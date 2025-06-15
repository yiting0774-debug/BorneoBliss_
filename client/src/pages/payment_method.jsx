// src/components/TngPaymentButton.jsx
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function TngPaymentButton({ bookingId, amount }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleTngPayment = async () => {
    setLoading(true);
    setError('');
    try {
      // Call your backend API to create TNG payment
      // This should return a paymentsURL for redirection
      const res = await axios.post('/api/create-tng-payment', {
        bookingId,
        amount,
      });

      if (res.data && res.data.paymentUrl) {
        // Redirect the user to TNG payments
        window.location.href = res.data.paymentUrl;
      } else {
        setError('Unable to create TNG payments.');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to create TNG payments.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        disabled={loading}
        onClick={handleTngPayment}
        className="w-full p-2 rounded-md bg-blue-500 text-gray-50 font-semibold hover:bg-blue-600">
        Pay with Touch 'n Go eWallet
      </button>
      {error && <p className="text-red-500 mt-4">{error}</p>}
    </div>
  );
}

export default TngPaymentButton;
