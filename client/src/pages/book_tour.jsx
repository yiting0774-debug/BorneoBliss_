import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const BookTour = () => {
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
    bulk_order: '',
  });

  const navigate = useNavigate();

  // Get user_id from the URL
  const user_id = new URLSearchParams(window.location.search).get('userId');

  useEffect(() => {
    if (!user_id) return;

    const fetchUserAndTours = async () => {
      try {
        const userRes = await axios.post(`http://localhost:5174/book_tour/${user_id}`);
        setRegistrationId(userRes.data.registration_id);
      } catch (err) {
        setError('Failed to fetch user registration info');
      }

      try {
        const toursRes = await axios.get(`http://localhost:5174/manage_tour`);
        setTours(toursRes.data);
      } catch {
        setError('Failed to fetch tours');
      }
    };

    fetchUserAndTours();
  }, [user_id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.tour_id || !formData.ticket_count || !formData.check_in_date || !formData.check_out_date) {
      setMessage({ type: 'error', content: 'Please fill in all required fields.' });
      return;
    }

    const storedUserId = sessionStorage.getItem('user_id');
    if (!storedUserId) {
      setMessage({ type: 'error', content: 'User not logged in.' });
      return;
    }

    const bookingData = {
      user_id: user_id,  // Ensure we're passing user_id
      tour_id: formData.tour_id,
      ticket_count: formData.ticket_count,
      check_in_date: formData.check_in_date,
      check_out_date: formData.check_out_date,
      bulk_order: registrationId === 2 ? formData.bulk_order : 0,
    };

    setLoading(true);
    try {
      const response = await axios.post(`http://localhost:5174/book_tour/${user_id}`, bookingData);

      if (response.data.success) {
        setMessage({ type: 'success', content: 'Tour booked successfully!' });

        setTimeout(() => {
          navigate(`/book_confirmation/${response.data.booking_id}`);
        }, 2000);  
      } else {
        setMessage({ type: 'error', content: response.data.message || 'Tour booking error!' });
      }
    } catch (error) {
      console.error('Booking failed:', error);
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
          <select
          name="tour_id"
            value={formData.tour_id}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select a Tour</option>
            {tours.map((tour) => (
              <option key={tour.id} value={tour.id}>
                {tour.name}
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
