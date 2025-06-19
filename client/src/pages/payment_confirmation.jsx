// import React, { useState, useEffect } from 'react';
// import { useParams, useLocation, useNavigate } from 'react-router-dom';
// import { PayPalButtons } from "@paypal/react-paypal-js";
// import axios from 'axios';

// function PaymentConfirmation() {
//   const { booking_id } = useParams();
//   const location = useLocation();
//   const navigate = useNavigate();

//   // Retrieve totalCost from state passed by BookConfirmation
//   const totalCost = location.state?.totalCost;

//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [paymentMethod, setPaymentMethod] = useState('');
  
//   // Handle payments with card or fpx
//   const handleStripe = async () => {
//     if (!totalCost) return;

//     try {
//       setLoading(true);
//       setError('');
//       // Here we can create a checkout with card or fpx
//       const res = await axios.post("http://localhost:5174/create-checkout-session", {
//         tour_name: "Borneo Adventure Package",
//         amount: totalCost // parsed from booking info
//       });

//       if (res.data && res.data.url) {
//         // Redirect to checkout
//         window.location.href = res.data.url;
//       } else {
//         setError("Unable to create payments.");
//       }
//     } catch (err) {
//       console.error(err);
//       setError(`An error occurred while creating payments: ${err.message}`);
//     } finally {
//       setLoading(false);
//     }
//   };


//   return (
//     <div className="flex items-center justify-center min-h-screen bg-blue-50">
//       <div className="w-full max-w-md p-6 rounded-2xl shadow-2xl bg-blue-100 transform hover:shadow-3xl transition transform ease-in-out duration-500">
//         <h2 className="text-3xl font-semibold mb-6 text-blue-900">Payment Confirmation</h2>

//         {loading && <p className="text-blue-500 font-semibold">Processing...</p>}

//         {error && <p className="text-red-500 font-semibold mb-4">{error}</p>}

//         {!loading && !error && (
//           <div>
//             {/* Booking info */}
//             <div className="mb-5 p-4 rounded-md bg-blue-50 border border-blue-300">
//               <label className="block font-semibold text-blue-900">Booking ID</label>
//               <input disabled className="w-full p-2 rounded-md border border-blue-300 bg-blue-50" value={booking_id} />

//               <label className="block font-semibold text-blue-900 mt-4">Total Amount</label>
//               <input disabled className="w-full p-2 rounded-md border border-blue-300 bg-blue-50" value={`RM${parseFloat(totalCost).toFixed(2)}`} />
//             </div>

//             {/* Select Payment Method */}
//             <h4 className="font-semibold text-blue-900 mb-4">Select Payment Method</h4>
//             <div className="flex space-x-4 mb-6">
//               {/* PayPal */}
//               <div
//                 onClick={() => setPaymentMethod('paypal')}
//                 className={`flex-1 p-4 rounded-md shadow-md transform hover:shadow-2xl hover:scale-105 transition transform ease-in-out cursor-pointer text-center ${
//                     paymentMethod === 'paypal' ? 'bg-blue-500 text-gray-50' : 'bg-blue-50 text-blue-900'
//                 }`}
//               >
//               {/* icon can be a local PNG/SVG placed in your public/images folder*/}
//                 <img src="/images/paypal.png" alt="PayPal Logo" className="mb-3 w-20 m-auto" />
//                 <p className="text-lg font-semibold">PayPal</p>
//               </div>

//               {/* Credit Card or FPX */}
//               <div
//                 onClick={() => setPaymentMethod('stripe')}
//                 className={`flex-1 p-4 rounded-md shadow-md transform hover:shadow-2xl hover:scale-105 transition transform ease-in-out cursor-pointer ${
//                   paymentMethod === 'stripe' ? 'bg-blue-500 text-gray-50' : 'bg-blue-50 text-blue-900'
//                 }`}
//               >
//                 {/* icon can be a local PNG/SVG placed in your public/images folder*/}
//                 <img src="/images/stripe.png" alt="Card or FPX Logo" className="mb-3 w-20 m-auto" />
//                 <p className="text-lg font-semibold">Card or FPX</p>
//               </div>
//             </div>

//             {/* PayPal or Stripe button */}
//             {paymentMethod === 'paypal' && (
//               <div className="bg-blue-50 p-4 rounded-md shadow-inner">
//                 <PayPalButtons
//                     style={{ layout: "horizontal" }}
//                     createOrder={(data, actions) => {
//                         return actions.order.create({ 
//                             purchase_units: [{ amount: { value: parseFloat(totalCost).toFixed(2) } }] 
//                         });
//                     }}
//                     onApprove={(data, actions) => {
//                         return actions.order.capture().then((details) => {
//                             console.log("Transaction completed by " + details.payer.name.given_name);
//                             navigate('/payment_proceed', { state: { booking_id, totalCost } });
//                         });
//                     }}
//                     onError={(err) => {
//                         console.error(err);
//                         setError("An error occurred during payments.");
//                     }}
//                 />
//               </div>
//             )}

//             {paymentMethod === 'stripe' && (
//               <button
//                 disabled={loading}
//                 onClick={handleStripe}
//                 className="w-full p-2 rounded-md bg-blue-500 text-gray-50 font-semibold transform hover:bg-blue-600 hover:shadow-2xl hover:scale-105 transition transform ease-in-out">
//                 Pay with Card or FPX
//               </button>
//             )}

//           </div>
//         )}

//       </div>
//     </div>
//   );
// }

// export default PaymentConfirmation;
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';

function PaymentConfirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking_id = location.state?.booking_id;
  const totalCost = location.state?.totalCost;

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');

  useEffect(() => {
    if (!booking_id || !totalCost) {
      setError('Missing booking data. Please go back and rebook.');
    }
  }, [booking_id, totalCost]);

  const handleStripe = async () => {
    if (!totalCost) return;

    try {
      setLoading(true);
      setError('');
      const res = await axios.post("http://localhost:5174/create-checkout-session", {
        tour_name: "Borneo Adventure Package",
        amount: totalCost
      });

      if (res.data?.url) {
        window.location.href = res.data.url;
      } else {
        setError("Unable to create Stripe session.");
      }
    } catch (err) {
      setError("Stripe error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-blue-50">
      <div className="w-full max-w-md p-6 rounded-2xl shadow-2xl bg-blue-100">
        <h2 className="text-3xl font-semibold mb-6 text-blue-900">Payment Confirmation</h2>

        {loading && <p className="text-blue-500 font-semibold">Processing...</p>}
        {error && <p className="text-red-500 font-semibold mb-4">{error}</p>}

        {!loading && !error && (
          <>
            <div className="mb-5 p-4 rounded-md bg-blue-50 border border-blue-300">
              <p className="font-semibold text-blue-900">Total Amount</p>
              <input disabled className="w-full p-2 rounded-md border bg-blue-50" value={`RM${parseFloat(totalCost).toFixed(2)}`} />
            </div>

            <h4 className="font-semibold text-blue-900 mb-4">Select Payment Method</h4>
            <div className="flex space-x-4 mb-6">
              <div onClick={() => setPaymentMethod('paypal')} className={`cursor-pointer p-4 flex-1 rounded shadow-md text-center ${paymentMethod === 'paypal' ? 'bg-blue-500 text-white' : 'bg-white'}`}>
                <img src="/images/paypal.png" alt="PayPal" className="mb-2 w-20 mx-auto" />
                <p>PayPal</p>
              </div>
              <div onClick={() => setPaymentMethod('stripe')} className={`cursor-pointer p-4 flex-1 rounded shadow-md text-center ${paymentMethod === 'stripe' ? 'bg-blue-500 text-white' : 'bg-white'}`}>
                <img src="/images/stripe.png" alt="Stripe" className="mb-2 w-20 mx-auto" />
                <p>Card or FPX</p>
              </div>
            </div>

            {paymentMethod === 'paypal' && (
              <PayPalButtons
                style={{ layout: "horizontal" }}
                createOrder={(data, actions) => {
                  return actions.order.create({ purchase_units: [{ amount: { value: totalCost.toFixed(2) } }] });
                }}
                onApprove={(data, actions) => {
                  return actions.order.capture().then((details) => {
                    navigate('/payment_proceed', { state: { booking_id, totalCost } });
                  });
                }}
                onError={(err) => setError("PayPal error: " + err.message)}
              />
            )}

            {paymentMethod === 'stripe' && (
              <button onClick={handleStripe} className="w-full py-2 mt-4 rounded bg-blue-500 text-white hover:bg-blue-600">
                Pay with Card or FPX
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default PaymentConfirmation;
