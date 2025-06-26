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

  // Auto-dismiss alert after 3 seconds
  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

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
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-lg relative">

        {/* Floating Alert */}
        {(success || error) && (
          <div className="fixed top-6 left-1/2 transform -translate-x-1/2 w-full max-w-md z-50">
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-md border ${
                success
                  ? 'bg-green-100 text-green-800 border-green-300'
                  : 'bg-red-100 text-red-800 border-red-300'
              }`}
            >
              <svg className="bi" width="20" height="20" role="img" aria-label="icon">
                <use
                  xlinkHref={
                    success
                      ? '#check-circle-fill'
                      : '#exclamation-triangle-fill'
                  }
                />
              </svg>
              <span className="font-medium">{success || error}</span>
            </div>
          </div>
        )}

        {/* SVG Symbols */}
        <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
          <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
              0 0 0-1.08.022L7.477 9.417 5.384 
              7.323a.75.75 0 0 0-1.06 
              1.06L6.97 11.03a.75.75 0 0 0 
              1.079-.02l3.992-4.99a.75.75 0 0 
              0-.01-1.05z" />
          </symbol>
          <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
              0L.165 13.233c-.457.778.091 
              1.767.98 1.767h13.713c.889 0 
              1.438-.99.98-1.767L8.982 
              1.566zM8 5c.535 0 .954.462.9.995l-.35 
              3.507a.552.552 0 0 1-1.1 
              0L7.1 5.995A.905.905 0 0 1 8 
              5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
          </symbol>
        </svg>

        <h2 className="text-2xl font-bold mb-4">💳 Payment Confirmation</h2>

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
