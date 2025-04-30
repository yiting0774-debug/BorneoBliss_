import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { FaChartColumn } from 'react-icons/fa6';

const PaymentConfirmation = () => {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [bookingId, setBookingId] = useState(null);
  const [amount, setAmount] = useState(0);
  const [paymentProof, setPaymentProof] = useState(null);

  // Get the booking_id and total_cost from session or props if available.
  useEffect(() => {
    const bookingData = JSON.parse(sessionStorage.getItem('bookingData'));
    if (bookingData) {
      setBookingId(bookingData.bookingId);
      setAmount(bookingData.totalCost);
    }
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPaymentProof(file);
    }
  };

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();

    if (!paymentProof) {
      setError('Please upload a payment proof.');
      return;
    }

    const formData = new FormData();
    formData.append('payment_proof', paymentProof);
    formData.append('total_cost', amount);

    try {
      const response = await fetch("/api/payment_confirmation", {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess("Payment submitted successfully.");
        setError('');
        setPaymentProof(null); // Reset payment proof input
        sessionStorage.removeItem('bookingData'); // Optionally, reset booking data after successful payment.
      } else {
        setError(data.message || 'Failed to submit payment.');
      }
    } catch (err) {
      setError("Failed to submit payment.");
      console.error("Error submitting payment: ", err);
    }
  };

  return (
    <div>
      <h2>Payment Confirmation</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {bookingId && !success && (
        <form onSubmit={handlePaymentSubmit} encType="multipart/form-data">
          <input type="hidden" name="total_cost" value={amount} />
          <p><strong>Booking ID:</strong> {bookingId}</p>
          <p><strong>Total Amount:</strong> RM{amount.toFixed(2)}</p>

          <label>Upload Payment Proof:</label><br />
          <input 
            type="file" 
            name="payment_proof" 
            accept="image/*" 
            required
            onChange={handleFileChange} 
          /><br /><br />

          <button type="submit">Submit Payment</button>
        </form>
      )}
    </div>
  );
};

export default PaymentConfirmation;
