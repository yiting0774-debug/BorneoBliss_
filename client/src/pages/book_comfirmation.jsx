import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function BookConfirmation({ userId }) {
  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [tourId, setTourId] = useState(null);
  const [ticketCount, setTicketCount] = useState(null);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [bulkOrder, setBulkOrder] = useState(0);
  const [price, setPrice] = useState(null);
  const [tourName, setTourName] = useState('');
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    const sessionTourId = sessionStorage.getItem('tour_id');
    const sessionTicketCount = sessionStorage.getItem('ticket_count');
    const sessionCheckInDate = sessionStorage.getItem('check_in_date');
    const sessionCheckOutDate = sessionStorage.getItem('check_out_date');
    const sessionBulkOrder = sessionStorage.getItem('bulk_order') || 0;

    if (sessionTourId && sessionTicketCount) {
      setTourId(sessionTourId);
      setTicketCount(sessionTicketCount);
      setCheckInDate(sessionCheckInDate);
      setCheckOutDate(sessionCheckOutDate);
      setBulkOrder(Number(sessionBulkOrder));

      axios
        .get(`http://localhost:5174/manage_tour?tour_id=${sessionTourId}`)
        .then((res) => {
          const { price, name } = res.data;
          setPrice(price);
          setTourName(name);
          setTotalCost(Number(price) * Number(sessionTicketCount));
        })
        .catch(() => {
          setError('No booking data found');
        });
    } else {
      setError('No booking data found');
    }
  }, []);

  const handleProceed = (e) => {
    e.preventDefault();
    navigate('/payment_confirmation', {
      state: {
        tour_id: tourId,
        ticket_count: ticketCount,
        check_in_date: checkInDate,
        check_out_date: checkOutDate,
        bulk_order: bulkOrder,
      },
    });
  };

  return (
    <div>
      <h2>Booking Confirmation</h2>

      {error && <p>{error}</p>}

      <p>
        <strong>Tour:</strong> {tourName}
      </p>
      <p>
        <strong>Tickets:</strong> {ticketCount}
      </p>
      <p>
        <strong>Check-In Date:</strong> {checkInDate}
      </p>
      <p>
        <strong>Check-Out Date:</strong> {checkOutDate}
      </p>

      {bulkOrder > 0 && (
        <p>
          Bulk Order Quantity: {bulkOrder}
        </p>
      )}

      <h3>Total Cost: ${totalCost.toFixed(2)}</h3>

      <p>Payment Instructions: Please make the payment to the bank account provided and upload the payment proof once done.</p>

      <form onSubmit={handleProceed}>
        <input type="hidden" name="tour_id" value={tourId} />
        <input type="hidden" name="ticket_count" value={ticketCount} />
        <input type="hidden" name="total_cost" value={totalCost} />
        <input type="hidden" name="check_in_date" value={checkInDate} />
        <input type="hidden" name="check_out_date" value={checkOutDate} />
        <input type="hidden" name="bulk_order" value={bulkOrder} />
        <button type="submit">Proceed to Payment</button>
      </form>
    </div>
  );
}

const styles = {
  input: {
    border: '1px solid black',
  },
};
