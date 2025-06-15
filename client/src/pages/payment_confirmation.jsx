import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';

function PaymentConfirmation() {
  const { booking_id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve totalCost from state passed by BookConfirmation
  const totalCost = location.state?.totalCost;

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  
  // Handle payments with card or fpx
  const handleStripe = async () => {
    if (!totalCost) return;

    try {
      setLoading(true);
      setError('');
      // Here we can create a checkout with card or fpx
      const res = await axios.post("http://localhost:5174/create-checkout-session", {
        tour_name: "Borneo Adventure Package",
        amount: totalCost // parsed from booking info
      });

      if (res.data && res.data.url) {
        // Redirect to checkout
        window.location.href = res.data.url;
      } else {
        setError("Unable to create payments.");
      }
    } catch (err) {
      console.error(err);
      setError(`An error occurred while creating payments: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="max-w-md m-auto p-6 rounded-md shadow-md bg-gray-50 mt-10">
      <h2 className="text-2xl font-semibold mb-4">Payment Confirmation</h2>

      {loading && <p>Loading...</p>}

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {!loading && !error && (
        <div>
          {/* Booking info */}
          <div className="mb-4">
            <label className="block font-semibold">Booking ID</label>
            <input disabled className="w-full p-2 rounded border border-gray-300 bg-gray-100" value={booking_id} />
          </div>

          <div className="mb-4">
            <label className="block font-semibold">Total Amount</label>
            <input disabled className="w-full p-2 rounded border border-gray-300 bg-gray-100" value={`RM${parseFloat(totalCost).toFixed(2)}`} />
          </div>

          {/* Select Payment Method */}
          <h4 className="font-semibold">Select Payment Method</h4>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 mb-4">
            <option value="">Select</option>
            <option value="paypal">PayPal</option>
            <option value="stripe">Card or FPX</option>
          </select>

          {/* PayPal or Stripe button */}
          {paymentMethod === 'paypal' && (
            <PayPalButtons
              style={{ layout: "horizontal" }}
              createOrder={(data, actions) => {
                return actions.order.create({ 
                    purchase_units: [{ amount: { value: parseFloat(totalCost).toFixed(2) } }] 
                });
              }}
              onApprove={(data, actions) => {
                return actions.order.capture().then((details) => {
                    console.log("Transaction completed by " + details.payer.name.given_name);
                    navigate('/payment_proceed', { state: { booking_id, totalCost } });
                });
              }}
              onError={(err) => {
                console.error(err);
                setError("An error occurred during payments.");
              }}
            />
          )}

          {paymentMethod === 'stripe' && (
            <button
              disabled={loading}
              onClick={handleStripe}
              className="w-full p-2 rounded-md bg-blue-500 text-gray-50 font-semibold hover:bg-blue-600">
              Pay with Card or FPX
            </button>
          )}

        </div>
      )}

    </div>
  );
}

export default PaymentConfirmation;
