// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useLocation, useNavigate } from 'react-router-dom';

// const BookConfirmation = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const booking_id = location.state?.booking_id;

//   const [error, setError] = useState('');
//   const [booking, setBooking] = useState(null);
//   const [message, setMessage] = useState({ text: '', type: '' });

//   const formatDate = (isoDate) => (isoDate ? isoDate.slice(0, 10) : '');

//   useEffect(() => {
//     if (!booking_id) {
//       setError('No booking ID provided.');
//       setMessage({ text: 'No booking ID provided.', type: 'error' });
//       return;
//     }

//     axios
//       .post(`http://localhost:5174/book_confirmation`, { booking_id })
//       .then((res) => {
//         if (res.data.success) {
//           setBooking(res.data.booking);
//           setMessage({ text: 'Booking loaded successfully.', type: 'success' });
//         } else {
//           setError(res.data.message || 'Booking not found.');
//           setMessage({ text: res.data.message || 'Booking not found.', type: 'error' });
//         }
//       })
//       .catch(() => {
//         setError('Failed to load booking confirmation.');
//         setMessage({ text: 'Failed to load booking confirmation.', type: 'error' });
//       });
//   }, [booking_id]);

//   useEffect(() => {
//     if (message.text) {
//       const timer = setTimeout(() => setMessage({ text: '', type: '' }), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);

//   const handleProceed = (e) => {
//     e.preventDefault();
//     if (!booking) return;

//     const totalCost = Number(booking.price) * Number(booking.ticket_count);

//     navigate(`/payment_confirmation`, {
//       state: {
//         booking_id: booking.booking_id,
//         bookable_id: booking.bookable_id,
//         bookable_type: booking.bookable_type,
//         name: booking.name,
//         price: booking.price,
//         ticket_count: booking.ticket_count,
//         check_in_date: booking.check_in_date,
//         check_out_date: booking.check_out_date,
//         bulk_order: booking.bulk_order || 0,
//         totalCost: totalCost.toFixed(2),
//       },
//     });
//   };

//   const handleReturnToBooking = () => {
//     if (booking?.booking_id) {
//       localStorage.setItem('restoreBookingId', booking.booking_id);
//     }
//     navigate('/book_tour');
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4 py-8">
//       {message.text && (
//         <div className="fixed top-6 left-1/2 transform -translate-x-1/2 w-full max-w-md z-50">
//           <div
//             className={`flex items-center gap-3 rounded-lg px-4 py-3 shadow-md border ${
//               message.type === 'success'
//                 ? 'bg-green-100 text-green-800 border-green-300'
//                 : 'bg-red-100 text-red-800 border-red-300'
//             }`}
//           >
//             <span className="font-medium">{message.text}</span>
//           </div>
//         </div>
//       )}

//       <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
//           🎟️ Booking Confirmation
//         </h2>

//         {error && <p className="text-red-600 font-medium mb-4">{error}</p>}

//         {booking && (
//           <>
//             <div className="space-y-2 mb-6 text-sm text-gray-700">
//               <div className="flex">
//                 <div className="w-32 font-medium">
//                   {booking.bookable_type === 'package' ? 'Package' : 'Tour'}
//                 </div>
//                 <div>: {booking.name}</div>
//               </div>
//               <div className="flex">
//                 <div className="w-32 font-medium">Tickets</div>
//                 <div>: {booking.ticket_count}</div>
//               </div>
//               {booking.bookable_type === 'package' ? (
//                 <>
//                   <div className="flex">
//                     <div className="w-32 font-medium">Check-In</div>
//                     <div>: {formatDate(booking.check_in_date)}</div>
//                   </div>
//                   <div className="flex">
//                     <div className="w-32 font-medium">Check-Out</div>
//                     <div>: {formatDate(booking.check_out_date)}</div>
//                   </div>
//                 </>
//               ) : (
//                 <div className="flex">
//                   <div className="w-32 font-medium">Booking Date</div>
//                   <div>: {formatDate(booking.check_in_date)}</div>
//                 </div>
//               )}
//               {booking.bulk_order > 0 && (
//                 <div className="flex">
//                   <div className="w-32 font-medium">Bulk Quantity</div>
//                   <div>: {booking.bulk_order}</div>
//                 </div>
//               )}
//               <div className="flex pt-2 text-base">
//                 <div className="w-32 font-semibold">Total</div>
//                 <div className="text-blue-600 font-semibold">
//                   : RM{(booking.price * booking.ticket_count).toFixed(2)}
//                 </div>
//               </div>
//             </div>

//             <form onSubmit={handleProceed} className="space-y-3">
//               <button
//                 type="submit"
//                 className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition font-semibold"
//               >
//                 Proceed to Payment
//               </button>

//               <button
//                 type="button"
//                 onClick={handleReturnToBooking}
//                 className="w-full border border-gray-300 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg transition font-medium"
//               >
//                 Return Back
//               </button>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default BookConfirmation;
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const BookConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking_id = location.state?.booking_id;

  const [error, setError] = useState("");
  const [booking, setBooking] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });

  const formatDate = (isoDate) => (isoDate ? isoDate.slice(0, 10) : "");

  useEffect(() => {
    if (!booking_id) {
      setError("No booking ID provided.");
      setMessage({ text: "No booking ID provided.", type: "error" });
      return;
    }

    axios
      .post("http://localhost:5174/book_confirmation", { booking_id })
      .then((res) => {
        if (res.data.success) {
          setBooking(res.data.booking);
          setMessage({ text: "Booking loaded successfully.", type: "success" });
        } else {
          setError(res.data.message || "Booking not found.");
          setMessage({
            text: res.data.message || "Booking not found.",
            type: "error",
          });
        }
      })
      .catch(() => {
        setError("Failed to load booking confirmation.");
        setMessage({
          text: "Failed to load booking confirmation.",
          type: "error",
        });
      });
  }, [booking_id]);

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: "", type: "" }), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleProceed = (e) => {
    e.preventDefault();
    if (!booking) return;

    const totalCost = Number(booking.price) * Number(booking.ticket_count);

    navigate("/payment_confirmation", {
      state: {
        booking_id: booking.booking_id,
        bookable_id: booking.bookable_id,
        bookable_type: booking.bookable_type,
        name: booking.name,
        price: booking.price,
        ticket_count: booking.ticket_count,
        check_in_date: booking.check_in_date,
        check_out_date: booking.check_out_date,
        bulk_order: booking.bulk_order || 0,
        totalCost: totalCost.toFixed(2),
      },
    });
  };

  const handleReturnToBooking = () => {
    if (booking?.booking_id) {
      localStorage.setItem("restoreBookingId", booking.booking_id);
    }
    navigate("/book_tour");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4 py-8">
      {message.text && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 w-full max-w-md z-50">
          <div
            className={`flex items-center gap-3 rounded-lg px-4 py-3 shadow-md border ${
              message.type === "success"
                ? "bg-green-100 text-green-800 border-green-300"
                : "bg-red-100 text-red-800 border-red-300"
            }`}
          >
            <span className="font-medium">{message.text}</span>
          </div>
        </div>
      )}

      <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">
          🎟 Booking Confirmation
        </h2>

        {error && <p className="text-red-600 font-medium mb-4">{error}</p>}

        {booking && (
          <>
            <div className="space-y-2 mb-6 text-sm text-gray-700">
              <div className="flex">
                <div className="w-32 font-medium">
                  {booking.bookable_type === "package" ? "Package" : "Tour"}
                </div>
                <div>: {booking.name}</div>
              </div>
              <div className="flex">
                <div className="w-32 font-medium">Tickets</div>
                <div>: {booking.ticket_count}</div>
              </div>
              {booking.bookable_type === "package" ? (
                <>
                  <div className="flex">
                    <div className="w-32 font-medium">Check-In</div>
                    <div>: {formatDate(booking.check_in_date)}</div>
                  </div>
                  <div className="flex">
                    <div className="w-32 font-medium">Check-Out</div>
                    <div>: {formatDate(booking.check_out_date)}</div>
                  </div>
                </>
              ) : (
                <div className="flex">
                  <div className="w-32 font-medium">Booking Date</div>
                  <div>: {formatDate(booking.check_in_date)}</div>
                </div>
              )}
              {booking.bulk_order > 0 && (
                <div className="flex">
                  <div className="w-32 font-medium">Bulk Quantity</div>
                  <div>: {booking.bulk_order}</div>
                </div>
              )}
              <div className="flex pt-2 text-base">
                <div className="w-32 font-semibold">Total</div>
                <div className="text-blue-600 font-semibold">
                  : RM{(booking.price * booking.ticket_count).toFixed(2)}
                </div>
              </div>
            </div>

            <form onSubmit={handleProceed} className="space-y-3">
              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition font-semibold"
              >
                Proceed to Payment
              </button>

              <button
                type="button"
                onClick={handleReturnToBooking}
                className="w-full border border-gray-300 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg transition font-medium"
              >
                Return Back
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default BookConfirmation;
