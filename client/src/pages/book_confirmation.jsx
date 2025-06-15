import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const BookConfirmation = () => {
  const { booking_id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    if (!booking_id) {
      setError('No booking ID found in URL.');
      return;
    }

    axios
      .get(`http://localhost:5174/book_confirmation/${booking_id}`)
      .then((res) => {
        if (res.data.success) {
          setBooking(res.data.booking);
        } else {
          setError('Booking not found.');
        }
      })
      .catch(() => {
        setError('Failed to load booking confirmation.');
      });
  }, [booking_id]);

  // Format ISO date string to YYYY-MM-DD
  const formatDate = (isoDate) => (isoDate ? isoDate.slice(0, 10) : '');

  if (error) return <div>Error: {error}</div>;
  if (!booking) return <div>Loading booking confirmation...</div>;

  const {
    tour_name,
    ticket_count,
    check_in_date,
    check_out_date,
    tour_price,
    bulk_order = 0,
  } = booking;

  const totalCost = tour_price * ticket_count;

  const handleProceed = (e) => {
    e.preventDefault();
    navigate(`/payment_confirmation/${booking.booking_id}`, {
      state: {
        tour_id: booking.tour_id,
        ticket_count,
        check_in_date,
        check_out_date,
        bulk_order,
        totalCost,
      },
    });
  };

  return (
    <div>
      <h2>Booking Confirmation</h2>

      <p><strong>Tour:</strong> {tour_name || 'N/A'}</p>
      <p><strong>Tickets:</strong> {ticket_count}</p>
      <p><strong>Check-In Date:</strong> {formatDate(check_in_date)}</p>
      <p><strong>Check-Out Date:</strong> {formatDate(check_out_date)}</p>

      {bulk_order > 0 && <span>{bulk_order}</span>}

      <h3>Total Cost: RM{totalCost.toFixed(2)}</h3>

      <p>
        Payment Instructions: Please make the payment to the bank account provided and upload the payment proof once done.
      </p>

      <form onSubmit={handleProceed}>
        <button type="submit">Proceed to Payment</button>
      </form>
    </div>
  );
};

export default BookConfirmation;
