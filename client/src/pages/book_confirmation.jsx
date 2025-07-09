import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const BookConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const formatDateOnly = (isoDate) =>
    isoDate ? new Date(isoDate).toISOString().split('T')[0] : '';
  const booking_id = location.state?.booking_id;

  const [error, setError] = useState('');
  const [booking, setBooking] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    if (!booking_id) {
      setError('No booking ID provided.');
      setMessage({ text: 'No booking ID provided.', type: 'error' });
      return;
    }

    axios
      .post(`http://localhost:5174/book_confirmation`, { booking_id })
      .then((res) => {
        if (res.data.success) {
          setBooking(res.data.booking);
          setMessage({ text: 'Booking loaded successfully.', type: 'success' });
        } else {
          setError(res.data.message || 'Booking not found.');
          setMessage({ text: res.data.message || 'Booking not found.', type: 'error' });
        }
      })
      .catch(() => {
        setError('Failed to load booking confirmation.');
        setMessage({ text: 'Failed to load booking confirmation.', type: 'error' });
      });
  }, [booking_id]);

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const formatDate = (isoDate) => (isoDate ? isoDate.slice(0, 10) : '');

  const handleProceed = (e) => {
    e.preventDefault();
    if (!booking) return;

    const totalCost = Number(booking.price) * Number(booking.ticket_count);

    navigate(`/payment_confirmation`, {
      state: {
        booking_id: booking.booking_id,
        bookable_id: booking.bookable_id,
        bookable_type: booking.bookable_type,
        name: booking.name,
        price: booking.price,
        ticket_count: booking.ticket_count,
        check_in_date: booking.check_in_date,
        check_out_date: booking.check_out_date,
        bulk_order: booking.bulk_order || 0,
        totalCost: totalCost.toFixed(2),
      },
    });
  };

  const handleReturnToBooking = () => {
    if (booking) {
      const restoreData = {
        bookable_id: booking.bookable_id,
        bookable_type: booking.bookable_type,
        name: booking.name,
        price: booking.price,
        ticket_count: booking.ticket_count,
        check_in_date: formatDateOnly(booking.check_in_date),
        check_out_date: formatDateOnly(booking.check_out_date),
        booking_date:
          booking.bookable_type === 'tour'
            ? formatDateOnly(booking.check_in_date)
            : formatDateOnly(booking.booking_date),
        bulk_order: booking.bulk_order || 0,
      };
      localStorage.setItem('restoreBookingData', JSON.stringify(restoreData));
    }
    navigate('/book_tour');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4 py-8">
      {/* SVG Icons */}
      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'none' }}>
        <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM12.03 4.97a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
        </symbol>
        <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
        </symbol>
      </svg>

      {/* Alert Message */}
      {message.text && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 w-full max-w-md z-50">
          <div
            className={`flex items-center gap-3 rounded-lg px-4 py-3 shadow-md border ${
              message.type === 'success'
                ? 'bg-green-100 text-green-800 border-green-300'
                : 'bg-red-100 text-red-800 border-red-300'
            }`}
          >
            <svg className="bi" width="20" height="20" role="img" aria-label="icon">
              <use
                xlinkHref={
                  message.type === 'success'
                    ? '#check-circle-fill'
                    : '#exclamation-triangle-fill'
                }
              />
            </svg>
            <span className="font-medium">{message.text}</span>
          </div>
        </div>
      )}

      {/* Confirmation Card */}
      <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
          🎟️ Booking Confirmation
        </h2>

        {error && <p className="text-red-600 font-medium mb-4">{error}</p>}

        {booking && (
          <>
            <div className="space-y-2 mb-6 text-sm text-gray-700">
              <div className="flex">
                <div className="w-32 font-medium">
                  {booking.bookable_type === 'package' ? 'Package' : 'Tour'}
                </div>
                <div>: {booking.name}</div>
              </div>

              <div className="flex">
                <div className="w-32 font-medium">Tickets</div>
                <div>: {booking.ticket_count}</div>
              </div>

              {booking.bookable_type === 'package' ? (
                <>
                  <div className="flex">
                    <div className="w-32 font-medium">Check-In</div>
                    <div>: {formatDate(booking.check_in_date)}</div>
                  </div>
                  <div className="flex">
                    <div className="w-32 font-medium">Check-Out</div>
                    <div>: {formatDate(booking.check_out_date)}</div>
                  </div>
                </>
              ) : (
                <div className="flex">
                  <div className="w-32 font-medium">Booking Date</div>
                  <div>: {formatDate(booking.check_in_date)}</div>
                </div>
              )}

              {booking.bulk_order > 0 && (
                <div className="flex">
                  <div className="w-32 font-medium">Bulk Quantity</div>
                  <div>: {booking.bulk_order}</div>
                </div>
              )}

              <div className="flex pt-2 text-base">
                <div className="w-32 font-semibold">Total</div>
                <div className="text-blue-600 font-semibold">
                  : RM{(booking.price * booking.ticket_count).toFixed(2)}
                </div>
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-4">
              Please make the payment to our official bank account to complete your booking.
            </div>

            <form onSubmit={handleProceed} className="space-y-3">
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition font-semibold"
              >
                Proceed to Payment
              </button>

              <button
                type="button"
                onClick={handleReturnToBooking}
                className="w-full border border-gray-300 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg transition font-medium"
              >
                Return Back
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BookConfirmation;