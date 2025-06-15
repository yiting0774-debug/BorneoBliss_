/*import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const BookTour = () => {
  const { id } = useParams();
  const [tours, setTours] = useState([]);
  const [registrationId, setRegistrationId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    tour_id: '',
    ticket_count: '',
    check_in_date: '',
    check_out_date: '',
    bulk_order: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserAndTours = async () => {
      try {
        const userRes = await axios.get(`http://localhost:5174/book_tour/${id}`);
        if (userRes.data.success) {
          setRegistrationId(userRes.data.account_type);
          if (!sessionStorage.getItem('user_id')) {
            sessionStorage.setItem('user_id', id);
          }
        } else {
          throw new Error(userRes.data.message || 'Failed to fetch user registration ID');
        }
      } catch (err) {
        setError('Failed to fetch user registration info');
        return;
      }
      try {
        const toursRes = await axios.get('http://localhost:5174/manage_tour');
        if (Array.isArray(toursRes.data)) {
          setTours(toursRes.data);
        } else if (toursRes.data.success && toursRes.data.tours) {
          setTours(toursRes.data.tours);
        } else {
          throw new Error('Invalid tours data format');
        }
      } catch (err) {
        setError('Failed to fetch tours');
      }
    };
    fetchUserAndTours();
  }, [id]);

  useEffect(() => {
    const ticketNum = Number(formData.ticket_count);
    if (registrationId === 2) {
      setFormData((prev) => ({
        ...prev,
        bulk_order: ticketNum >= 15 ? 1 : 0,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        bulk_order: 0,
      }));
    }
  }, [formData.ticket_count, registrationId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ticketNum = Number(formData.ticket_count);

    if (registrationId === 1 && ticketNum > 15) {
      setMessage({ type: 'error', content: 'You can only book up to 15 tickets for personal accounts.' });
      return;
    }

    if (registrationId === 2 && ticketNum < 15) {
      setMessage({ type: 'error', content: 'You must book at least 15 tickets for bulk accounts.' });
      return;
    }

    if (!formData.tour_id || !formData.ticket_count || !formData.check_in_date || !formData.check_out_date) {
      setMessage({ type: 'error', content: 'Please fill in all required fields.' });
      return;
    }

    // Get the current date (without time)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Convert form dates to Date
    const checkIn = new Date(formData.check_in_date);
    const checkOut = new Date(formData.check_out_date);

    if (checkIn < today) {
      alert('Check-in cannot be before today.');
      return;
    }

    if (checkOut <= checkIn) {
      alert('Check-out must be after Check-in.');
      return;
    }

    const storedUserId = sessionStorage.getItem('user_id');
    if (!storedUserId) {
      setMessage({ type: 'error', content: 'User not logged in.' });
      return;
    }

    const bookingData = {
      user_id: id,
      tour_id: formData.tour_id,
      ticket_count: ticketNum,
      check_in_date: formData.check_in_date,
      check_out_date: formData.check_out_date,
      bulk_order: registrationId === 2 ? formData.bulk_order : 0,
    };

    setLoading(true);
    try {
      const response = await axios.post(`http://localhost:5174/book_tour/${id}`, bookingData);
      if (response.data.success) {
        setMessage({ type: 'success', content: 'Tour booked successfully!' });
        setTimeout(() => {
          navigate(`/book_confirmation/${response.data.booking_id}`);
        }, 2000);
      } else {
        setMessage({ type: 'error', content: response.data.message || 'Tour booking error!' });
      }
    } catch (error) {
      setMessage({ type: 'error', content: 'An error occurred while booking the tour.' });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <h2>Book Tour</h2>
      {error && <p>{error}</p>}
      {message && <p>{message.content}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tour</label>
          <select name="tour_id" value={formData.tour_id} onChange={handleChange} style={styles.input}>
            <option value="">-- Select a Tour --</option>

            {/* Map tours with a safe fallback for property names *//*}
/*            {tours.map((tour) => (
              <option
                key={tour.tour_id ?? tour.id ?? tour._id ?? Math.random()}
                value={tour.tour_id ?? tour.id ?? tour._id ?? ''}
              >
                {/* Display name safely with fallbacks *//*} /
/*                {tour.tour_name ?? tour.name ?? 'Unnamed Tour'}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Ticket Count</label>
          <input
            type="number"
            name="ticket_count"
            value={formData.ticket_count}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div>
          <label>Check-in Date</label>
          <input
            type="date"
            name="check_in_date"
            value={formData.check_in_date}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div>
          <label>Check-out Date</label>
          <input
            type="date"
            name="check_out_date"
            value={formData.check_out_date}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        {registrationId === 2 && (
          <div>
            <label>Bulk Order</label>
            <input
              type="number"
              name="bulk_order"
              value={formData.bulk_order}
              onChange={handleChange}
              style={styles.input}
            />
          </div>
        )}

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Booking...' : 'Book Tour'}
        </button>
      </form>
    </div>
  );
};

const styles = {
  input: {
    border: '1px solid black',
    padding: '10px',
    width: '100%',
    marginBottom: '15px',
  },
  button: {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
    fontSize: '16px',
    width: '100%',
    marginTop: '20px',
  },
};

export default BookTour;
*/

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const BookTour = () => {
  const { id } = useParams();
  const [tours, setTours] = useState([]);
  const [registrationId, setRegistrationId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ 
    tour_id: '',
    ticket_count: '',
    check_in_date: '',
    check_out_date: '',
    bulk_order: 0, // This will be set internally
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserAndTours = async () => {
      try {
        const userRes = await axios.get(`http://localhost:5174/book_tour/${id}`);
        if (userRes.data.success) {
          setRegistrationId(userRes.data.account_type);
          if (!sessionStorage.getItem('user_id')) {
            sessionStorage.setItem('user_id', id);
          }
        } else {
          throw new Error(userRes.data.message || 'Failed to fetch user registration ID');
        }
      } catch (err) {
        setError('Failed to fetch user registration info');
        return;
      }
      try {
        const toursRes = await axios.get('http://localhost:5174/manage_tour');
        if (Array.isArray(toursRes.data)) {
          setTours(toursRes.data);
        } else if (toursRes.data.success && toursRes.data.tours) {
          setTours(toursRes.data.tours);
        } else {
          throw new Error('Invalid tours data format');
        }
      } catch (err) {
        setError('Failed to fetch tours');
      }
    };
    fetchUserAndTours();
  }, [id]);

  useEffect(() => {
    // Update bulk_order internally
    const ticketNum = Number(formData.ticket_count);
    if (registrationId === 2 && ticketNum >= 15) {
      setFormData((prev) => ({
        ...prev,
        bulk_order: 1,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        bulk_order: 0,
      }));
    }
  }, [formData.ticket_count, registrationId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ticketNum = Number(formData.ticket_count);

    if (registrationId === 1 && ticketNum > 15) {
      setMessage({ type: 'error', content: 'You can only book up to 15 tickets for personal accounts.' });
      return;
    }

    if (registrationId === 2 && ticketNum < 15) {
      setMessage({ type: 'error', content: 'You must book at least 15 tickets for bulk accounts.' });
      return;
    }

    if (!formData.tour_id ||
        !formData.ticket_count ||
        !formData.check_in_date ||
        !formData.check_out_date) {
      setMessage({ type: 'error', content: 'Please fill in all required fields.' });
      return;
    }

    // Get the current date (without time)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Convert form dates to Date
    const checkIn = new Date(formData.check_in_date);
    const checkOut = new Date(formData.check_out_date);

    if (checkIn < today) {
      alert('Check-in cannot be before today.');
      return;
    }

    if (checkOut <= checkIn) {
      alert('Check-out must be after Check-in.');
      return;
    }

    const storedUserId = sessionStorage.getItem('user_id');
    if (!storedUserId) {
      setMessage({ type: 'error', content: 'User not logged in.' });
      return;
    }

    const bookingData = {
      user_id: id,
      tour_id: formData.tour_id,
      ticket_count: ticketNum,
      check_in_date: formData.check_in_date,
      check_out_date: formData.check_out_date,
      bulk_order: formData.bulk_order,
    };

    setLoading(true);
    try {
      const response = await axios.post(`http://localhost:5174/book_tour/${id}`, bookingData);
      if (response.data.success) {
        setMessage({ type: 'success', content: 'Tour booked successfully!' });
        setTimeout(() => {
          navigate(`/book_confirmation/${response.data.booking_id}`);
        }, 2000);
      } else {
        setMessage({ type: 'error', content: response.data.message || 'Tour booking error!' });
      }
    } catch (error) {
      setMessage({ type: 'error', content: 'An error occurred while booking the tour.' });
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div>
      <h2>Book Tour</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {message && <p style={{ color: message.type === 'error' ? 'red' : 'green' }}>{message.content}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Tour</label>
          <select name="tour_id" value={formData.tour_id} onChange={handleChange} style={styles.input}>
            <option value="">-- Select a Tour --</option>

            {/* Loop through tours safely */}
            {tours.map((tour) => (
              <option
                key={tour.tour_id ?? tour.id ?? tour._id ?? Math.random()}
                value={tour.tour_id ?? tour.id ?? tour._id ?? ''}>
                {tour.tour_name ?? tour.name ?? 'Unnamed Tour'}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Ticket Count</label>
          <input
            type="number"
            name="ticket_count"
            value={formData.ticket_count}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div>
          <label>Check-in Date</label>
          <input
            type="date"
            name="check_in_date"
            value={formData.check_in_date}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div>
          <label>Check-out Date</label>
          <input
            type="date"
            name="check_out_date"
            value={formData.check_out_date}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        {/* We do NOT show the bulk_order field here */}

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Booking...' : 'Book Tour'}
        </button>
      </form>
    </div>
  );
};

const styles = {
  input: {
    border: '1px solid black',
    padding: '10px',
    width: '100%',
    marginBottom: '15px',
  },
  button: {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
    fontSize: '16px',
    width: '100%',
    marginTop: '20px',
  },
};

export default BookTour;
