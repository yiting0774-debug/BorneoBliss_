import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';

const PaymentConfirmation = () => {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [bookingId, setBookingId] = useState('');
  const [amount, setAmount] = useState(0);
  const [paymentProof, setPaymentProof] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPaymentProof(file);
    }
  };

  const handleSearchBooking = async (e) => {
    e.preventDefault();
    if (!bookingId) {
      setError('Please enter a booking ID.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`/api/booking/${bookingId}`); // Assuming an API endpoint that returns booking data
      const data = await response.json();

      if (response.ok) {
        setAmount(data.totalCost); // Assuming the API returns totalCost
        setError('');
      } else {
        setError(data.message || 'Booking not found.');
      }
    } catch (err) {
      setError("Failed to fetch booking data.");
      console.error("Error fetching booking data: ", err);
    } finally {
      setIsLoading(false);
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

      {!amount && !isLoading && (
        <div>
          <form onSubmit={handleSearchBooking}>
            <label>Enter Booking ID:</label>
            <input
              type="text"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              required
            />
            <button type="submit">Search Booking</button>
          </form>
        </div>
      )}

      {amount > 0 && !success && (
        <form onSubmit={handlePaymentSubmit} encType="multipart/form-data">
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

      {isLoading && <p>Loading...</p>}
    </div>
  );
};

export default PaymentConfirmation;
