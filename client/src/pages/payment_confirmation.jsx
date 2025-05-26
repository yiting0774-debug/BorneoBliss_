import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const PaymentConfirmation = () => {
  const { booking_id } = useParams();
  const [amount, setAmount] = useState('');
  const [paymentProof, setPaymentProof] = useState(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // Fetch booking data on mount
  useEffect(() => {
    if (!booking_id) {
      setError('No booking ID found in URL.');
      return;
    }

    axios.get(`http://localhost:5174/payment_confirmation/${booking_id}`)
      .then(res => {
        if (res.data && res.data.booking) {
          setAmount(res.data.booking.tour_price);
          setError('');
        } else {
          setError('Information not found.');
        }
      })
      .catch(() => {
        setError('Failed to load payment confirmation.');
      });
  }, [booking_id]);

  // Handle file selection
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setPaymentProof(e.target.files[0]);
    }
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!paymentProof) {
      setError("Please upload a payment proof.");
      return;
    }

    const formData = new FormData();
    formData.append('booking_id', booking_id);
    formData.append('amount', amount);
    formData.append('payment_proof', paymentProof); // the file

    try {
      const response = await axios.post(
        `http://localhost:5174/payment_confirmation/${booking_id}`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );

      if (response.data.success) {
        setSuccess("Payment submitted successfully.");
        setError('');
      } else {
        setError("Submission failed. Try again.");
        setSuccess('');
      }
    } catch (err) {
      setError("Failed to submit payment.");
      setSuccess('');
    }
  };

  return (
    <div>
      <h2>Payment Confirmation</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      {!success && (
        <form onSubmit={handleSubmit}>
          <p><strong>Booking ID:</strong> {booking_id}</p>
          <p><strong>Total Amount:</strong> RM{parseFloat(amount || 0).toFixed(2)}</p>

          <label>Upload Payment Proof:</label><br />
          <input
            type="file"
            name="payment_proof"
            accept="image/*,application/pdf"
            onChange={handleFileChange}
            required
          />
          <br /><br />

          <button type="submit">Submit Payment</button>
        </form>
      )}
    </div>
  );
};

export default PaymentConfirmation;
