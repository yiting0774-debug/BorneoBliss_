import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Loading from '../components/loading';

export default function BookTour() {
  const navigate = useNavigate();

  const selectedTourRaw = localStorage.getItem('selectedTour');
  let storedTour = null;

  try {
    const parsed = JSON.parse(selectedTourRaw);
    storedTour = Array.isArray(parsed) ? parsed[0] : parsed;
  } catch {
    console.error("Invalid selectedTour in localStorage");
    storedTour = null;
  }

  const [formData, setFormData] = useState({
    tour_id: storedTour?.tour_id || '',
    ticket_count: storedTour?.quantity || 1,
    check_in_date: storedTour?.date || '',
    check_out_date: storedTour?.type === 'deal' ? storedTour?.date || '' : '',
    bulk_order: 0,
  });

  const [registrationType, setRegistrationType] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const isDeal = storedTour?.type === "deal";

  useEffect(() => {
    if (!storedTour) return navigate('/');

    axios.get('http://localhost:5174/user/profile', { withCredentials: true })
      .then(res => {
        if (res.data.success && res.data.user?.account_type) {
          const type = res.data.user.account_type;
          setRegistrationType(type); // 1 = personal, 2 = business
          sessionStorage.setItem('user_id', res.data.user.user_id);
        } else {
          setError('User not authorized. Please login again.');
        }
      })
      .catch(() => setError('Unable to verify user session. Please login again.'));
  }, [navigate, storedTour]);

  useEffect(() => {
    if (message?.text) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'ticket_count') {
      const count = Number(value);
      if (count < 1) return;
      setFormData(prev => ({ ...prev, ticket_count: count }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const ticketNum = Number(formData.ticket_count);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkIn = new Date(formData.check_in_date);
    const checkOut = isDeal ? checkIn : new Date(formData.check_out_date);

    if (!formData.tour_id) {
      return setMessage({ type: 'error', text: 'Tour ID is missing. Please return and try again.' });
    }

    if (!formData.check_in_date || (!isDeal && !formData.check_out_date)) {
      return setMessage({ type: 'error', text: 'Please select all required date(s).' });
    }
    if (checkIn < today) {
      return setMessage({ type: 'error', text: 'Check-in date cannot be in the past.' });
    }
    if (!isDeal && checkOut < checkIn) {
      return setMessage({ type: 'error', text: 'Check-out must not be before check-in.' });
    }

    if (registrationType === 1 && ticketNum > 15) {
      return setMessage({ type: 'error', text: 'Personal account can book max 15 tickets.' });
    }
    if (registrationType === 2 && ticketNum < 15) {
      return setMessage({ type: 'error', text: 'Business account must book at least 15 tickets.' });
    }

    const user_id = sessionStorage.getItem('user_id');
    if (!user_id) {
      return setMessage({ type: 'error', text: 'User session expired. Please login again.' });
    }

    const payload = {
      bookable_id: formData.tour_id,
      bookable_type: 'tour',
      ticket_count: ticketNum,
      check_in_date: formData.check_in_date,
      check_out_date: isDeal ? formData.check_in_date : formData.check_out_date,
      bulk_order: registrationType === 2 && ticketNum >= 15 ? 1 : 0,
    };

    setLoading(true);

    try {
      const res = await axios.post('http://localhost:5174/book_tour', payload, {
        withCredentials: true,
      });

      if (res.data.success && res.data.booking_id) {
        localStorage.removeItem('selectedTour');
        localStorage.removeItem('cartItems');
        setMessage({ type: 'success', text: 'Booking successful!' });

        setTimeout(() => {
          navigate('/book_confirmation', { state: { booking_id: res.data.booking_id } });
        }, 1000);
      } else {
        setMessage({ type: 'error', text: res.data.message || 'Booking failed.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Error occurred during booking.' });
    } finally {
      setLoading(false);
    }
  };

  const isLoginError = error?.toLowerCase().includes('login');

  return (
    <div className="max-w-md w-full mx-auto my-10 p-6 md:p-8 bg-white rounded-xl shadow-xl">
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
        📅 <span>Tour Booking</span>
      </h2>

      {error && (
        <div className="bg-red-100 text-red-800 p-3 rounded mb-4 text-center">
          {isLoginError ? (
            <span>
              User not authorized. Please{' '}
              <a href="/registration" className="text-blue-600 underline font-medium">login</a> again.
            </span>
          ) : (
            error
          )}
        </div>
      )}

      {message?.text && (
        <div className={`mb-4 p-3 text-center rounded ${message.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Deal Name</label>
          <input
            type="text"
            value={storedTour?.name || '—'}
            readOnly
            disabled
            className="w-full p-3 border border-gray-300 rounded-md bg-gray-100 text-gray-700 cursor-not-allowed"
          />
        </div>

        <div className="text-sm text-gray-600">
          <strong>Price per Ticket:</strong> RM{parseFloat(storedTour?.price || 0).toFixed(2)}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ticket Count</label>
          <input
            type="number"
            name="ticket_count"
            min="1"
            value={formData.ticket_count}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
          />
        </div>

        <div className="text-sm font-semibold">
          <strong>Subtotal:</strong> RM{(parseFloat(storedTour?.price || 0) * formData.ticket_count).toFixed(2)}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {isDeal ? 'Booking Date' : 'Check-in Date'}
          </label>
          <input
            type="date"
            name="check_in_date"
            value={formData.check_in_date}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
          />
        </div>

        {!isDeal && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
            <input
              type="date"
              name="check_out_date"
              value={formData.check_out_date}
              onChange={handleChange}
              required
              className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={loading || isLoginError}
          className={`w-full py-3 rounded-md text-white font-semibold transition duration-200 ${loading || isLoginError ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
        >
          {loading ? <Loading /> : 'Book Now'}
        </button>
      </form>
    </div>
  );
}