import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function BookTour({ userId }) {
  const [tours, setTours] = useState([]);
  const [formData, setFormData] = useState({
    tour_id: '',
    ticket_count: '',
    check_in_date: '',
    check_out_date: '',
    bulk_order: '',
  });
  const [registrationId, setRegistrationId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) return;

    const fetchUserAndTours = async () => {
      try {
        const userRes = await axios.post(`http://localhost:5174/user_management?user_id=${userId}`);
        setRegistrationId(userRes.data.registration_id);
      } catch {
        setError("Failed to fetch user registration info");
      }

      try {
        const toursRes = await axios.get('http://localhost:5174/manage_tour');
        setTours(toursRes.data);
      } catch {
        setError("Failed to fetch tours");
      }
    };

    fetchUserAndTours();
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userId = sessionStorage.getItem("user_id");
    if (!userId) {
      setMessage({ type: 'error', content: 'User not logged in.' });
      return;
    }

    const bookingData = {
      user_id: userId,
      tour_id: formData.tour_id,
      ticket_count: formData.ticket_count,
      check_in_date: formData.check_in_date,
      check_out_date: formData.check_out_date,
      bulk_order: registrationId === 2 ? formData.bulk_order : 0,
    };

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:5174/book_tour", bookingData);

      if (response.data.success) {
        sessionStorage.setItem("tour_id", bookingData.tour_id);
        sessionStorage.setItem("ticket_count", bookingData.ticket_count);
        sessionStorage.setItem("check_in_date", bookingData.check_in_date);
        sessionStorage.setItem("check_out_date", bookingData.check_out_date);
        sessionStorage.setItem("bulk_order", bookingData.bulk_order);

        setMessage({ type: 'success', content: 'Tour booked successfully!' });

        // Delay for user to see success message
        setTimeout(() => {
          navigate(`/book_confirmation/${response.data.booking_id}`);
        }, 1500);
      } else {
        setMessage({ type: 'error', content: response.data.message || 'Tour booking error!' });
      }
    } catch (error) {
      console.error("Booking failed:", error);
      setMessage({ type: 'error', content: 'An error occurred while booking the tour.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Book a Tour</h2>

      {message && (
        <p style={{ color: message.type === 'success' ? 'green' : 'red' }}>
          {message.content}
        </p>
      )}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="tour_id">Select Tour:</label><br />
        <select
          id="tour_id"
          name="tour_id"
          value={formData.tour_id}
          onChange={handleChange}
          style={styles.input}
          required
        >
          <option value="">-- SELECT TOUR --</option>

          {/* Hardcoded options */}
          <option value="aa">aa</option>
          <option value="bb">bb</option>
          <option value="cc">cc</option>

          {/* Fetched tours */}
          {tours.map(tour => (
            <option key={tour.tour_id} value={tour.tour_id}>
              {tour.name}
            </option>
          ))}
        </select>
        <br /><br />

        <label>Number of tickets:</label><br />
        <input
          type="number"
          name="ticket_count"
          value={formData.ticket_count}
          onChange={handleChange}
          min="1"
          style={styles.input}
          required
        />
        <br /><br />

        <label>Check-In Date:</label><br />
        <input
          type="date"
          name="check_in_date"
          value={formData.check_in_date}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label>Check-Out Date:</label><br />
        <input
          type="date"
          name="check_out_date"
          value={formData.check_out_date}
          onChange={handleChange}
          required
        />
        <br /><br />

        {registrationId === 2 && (
          <>
            <label>Bulk Order Quantity</label><br />
            <input
              type="number"
              name="bulk_order"
              value={formData.bulk_order}
              onChange={handleChange}
              min="1"
              style={styles.input}
            />
            <br />
          </>
        )}

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Processing..." : "Proceed to Confirmation"}
        </button>
      </form>
    </div>
  );
}

const styles = {
  input: {
    border: '1px solid black',
    padding: '5px',
    width: '100%',
    marginBottom: '10px',
  },
  button: {
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    cursor: 'pointer',
    fontSize: '16px',
    width: '100%',
  },
};
