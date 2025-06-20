// // export default PaymentConfirmation;
// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import { PayPalButtons } from "@paypal/react-paypal-js";
// import axios from 'axios';

// function PaymentConfirmation() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const booking_id = location.state?.booking_id;
//   const totalCost = location.state?.totalCost;

//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [paymentMethod, setPaymentMethod] = useState('');

//   useEffect(() => {
//     if (!booking_id || !totalCost) {
//       setError('Missing booking data. Please go back and rebook.');
//     }
//   }, [booking_id, totalCost]);

//   const handleStripe = async () => {
//     if (!totalCost) return;

//     try {
//       setLoading(true);
//       setError('');
//       const res = await axios.post("http://localhost:5174/create-checkout-session", {
//         tour_name: "Borneo Adventure Package",
//         amount: totalCost
//       });

//       if (res.data?.url) {
//         window.location.href = res.data.url;
//       } else {
//         setError("Unable to create Stripe session.");
//       }
//     } catch (err) {
//       setError("Stripe error: " + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-blue-50">
//       <div className="w-full max-w-md p-6 rounded-2xl shadow-2xl bg-blue-100">
//         <h2 className="text-3xl font-semibold mb-6 text-blue-900">Payment Confirmation</h2>

//         {loading && <p className="text-blue-500 font-semibold">Processing...</p>}
//         {error && <p className="text-red-500 font-semibold mb-4">{error}</p>}

//         {!loading && !error && (
//           <>
//             <div className="mb-5 p-4 rounded-md bg-blue-50 border border-blue-300">
//               <p className="font-semibold text-blue-900">Total Amount</p>
//               <input disabled className="w-full p-2 rounded-md border bg-blue-50" value={`RM${parseFloat(totalCost).toFixed(2)}`} />
//             </div>

//             <h4 className="font-semibold text-blue-900 mb-4">Select Payment Method</h4>
//             <div className="flex space-x-4 mb-6">
//               <div onClick={() => setPaymentMethod('paypal')} className={`cursor-pointer p-4 flex-1 rounded shadow-md text-center ${paymentMethod === 'paypal' ? 'bg-blue-500 text-white' : 'bg-white'}`}>
//                 <img src="/images/paypal.png" alt="PayPal" className="mb-2 w-20 mx-auto" />
//                 <p>PayPal</p>
//               </div>
//               <div onClick={() => setPaymentMethod('stripe')} className={`cursor-pointer p-4 flex-1 rounded shadow-md text-center ${paymentMethod === 'stripe' ? 'bg-blue-500 text-white' : 'bg-white'}`}>
//                 <img src="/images/stripe.png" alt="Stripe" className="mb-2 w-20 mx-auto" />
//                 <p>Card or FPX</p>
//               </div>
//             </div>

//             {paymentMethod === 'paypal' && (
//               <PayPalButtons
//                 style={{ layout: "horizontal" }}
//                 createOrder={(data, actions) => {
//                   return actions.order.create({ purchase_units: [{ amount: { value: totalCost.toFixed(2) } }] });
//                 }}
//                 onApprove={(data, actions) => {
//                   return actions.order.capture().then((details) => {
//                     navigate('/payment_proceed', { state: { booking_id, totalCost } });
//                   });
//                 }}
//                 onError={(err) => setError("PayPal error: " + err.message)}
//               />
//             )}

//             {paymentMethod === 'stripe' && (
//               <button onClick={handleStripe} className="w-full py-2 mt-4 rounded bg-blue-500 text-white hover:bg-blue-600">
//                 Pay with Card or FPX
//               </button>
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const PaymentConfirmation = () => {
  const { state } = useLocation();
  const booking_id = state?.booking_id;

  const [amount, setAmount] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  // 1) Fetch booking detail via GET
  useEffect(() => {
    if (!booking_id) {
      setError('No booking ID provided.');
      return;
    }
    axios
      .get('http://localhost:5174/payment_confirmation', {
        params: { booking_id },
        withCredentials: true
      })
      .then(res => {
        if (res.data.success && res.data.booking) {
          setAmount(res.data.booking.total_cost);
          setError('');
        } else {
          setError(res.data.message || 'Booking not found.');
        }
      })
      .catch(() => {
        setError('Failed to fetch booking.');
      });
  }, [booking_id]);

  // 2) Submit payment via POST
  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'http://localhost:5174/payment_confirmation',
        { booking_id, amount },
        { withCredentials: true }
      );
      if (res.data.success) {
        setSuccess(res.data.message);
        setError('');
      } else {
        setError(res.data.message || 'Submission failed.');
      }
    } catch {
      setError('Error submitting payment.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">💳 Payment Confirmation</h2>

        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded border border-red-300">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-800 rounded border border-green-300">
            {success}
          </div>
        )}

        {!success && booking_id && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-medium text-gray-700">Booking ID</label>
              <div className="mt-1 p-2 bg-gray-100 rounded">{booking_id}</div>
            </div>

            <div>
              <label className="block font-medium text-gray-700">Total Amount</label>
              <div className="mt-1 p-2 bg-gray-100 rounded">
                RM{parseFloat(amount || 0).toFixed(2)}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
            >
              Confirm Payment
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default PaymentConfirmation;
