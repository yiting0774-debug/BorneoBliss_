// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useNavigate, useParams } from 'react-router-dom';

// const BookConfirmation = () => {
//   const { booking_id } = useParams();
//   const navigate = useNavigate();

//   const [error, setError] = useState('');
//   const [booking, setBooking] = useState(null);

//   useEffect(() => {
//     if (!booking_id) {
//       setError('No booking ID found in URL.');
//       return;
//     }

//     axios
//       .get(`http://localhost:5174/book_confirmation/${booking_id}`)
//       .then((res) => {
//         if (res.data.success) {
//           setBooking(res.data.booking);
//         } else {
//           setError('Booking not found.');
//         }
//       })
//       .catch(() => {
//         setError('Failed to load booking confirmation.');
//       });
//   }, [booking_id]);

//   // Format ISO date string to YYYY-MM-DD
//   const formatDate = (isoDate) => (isoDate ? isoDate.slice(0, 10) : '');

//   if (error) return <div className="p-4 text-red-500 font-semibold">Error: {error}</div>;
//   if (!booking) return <div className="p-4">Loading booking confirmation...</div>;

//   const {
//     tour_name,
//     ticket_count,
//     check_in_date,
//     check_out_date,
//     tour_price,
//     bulk_order = 0,
//     tour_id,
//     booking_id: id,
//   } = booking;

//   const totalCost = tour_price * ticket_count;

//   const handleProceed = (e) => {
//     e.preventDefault();

//     navigate(`/payment_confirmation/${id}`, {
//       state: {
//         tour_id,
//         ticket_count,
//         check_in_date,
//         check_out_date,
//         bulk_order,
//         totalCost,
//       },
//     });
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-50">
//       <div className="max-w-md p-6 bg-gray-100 rounded-lg shadow-md">
//         <h2 className="text-2xl font-semibold mb-4">Booking Confirmation</h2>

//         <div className="bg-gray-50 p-4 rounded-md mb-4">
//           <p className="mb-2"><strong>Tour:</strong> {tour_name || 'N/A'}</p>
//           <p className="mb-2"><strong>Tickets:</strong> {ticket_count}</p>
//           <p className="mb-2"><strong>Check-In Date:</strong> {formatDate(check_in_date)}</p>
//           <p className="mb-2"><strong>Check-Out Date:</strong> {formatDate(check_out_date)}</p>

//           {bulk_order > 0 && (
//             <p className="mb-2"><strong>Bulk Order Quantity:</strong> {bulk_order}</p>
//           )}

//           <h3 className="text-lg font-semibold mt-4">
//             Total Cost: <span className="text-blue-500">RM{totalCost.toFixed(2)}</span>
//           </h3>

//           <p className="text-gray-500 mt-4">
//             Payment Instructions: Please make the payment to the bank account.
//           </p>
//         </div>

//         <form onSubmit={handleProceed}>
//           <button
//             type="submit"
//             className="w-full py-2 px-4 font-semibold text-gray-50 bg-blue-500 rounded-md hover:bg-blue-600 transition duration-300 ease-in-out transform hover:scale-105">
//             Proceed to Payment
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';

const BookConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const booking_id = location.state?.booking_id;

  const [error, setError] = useState('');
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    if (!booking_id) {
      setError('No booking ID provided. Please book a tour first.');
      return;
    }

    axios
      .post(`http://localhost:5174/book_confirmation`, { booking_id })
      .then((res) => {
        if (res.data.success) {
          setBooking(res.data.booking);
        } else {
          setError('Booking not found.');
        }
      })
      .catch(() => {
        setError('Failed to load booking confirmation.');
      });
  }, [booking_id]);

  const formatDate = (isoDate) => (isoDate ? isoDate.slice(0, 10) : '');

  if (error) return <div className="p-4 text-red-500 font-semibold">Error: {error}</div>;
  if (!booking) return <div className="p-4">Loading booking confirmation...</div>;

  const {
    tour_name,
    ticket_count,
    check_in_date,
    check_out_date,
    tour_price,
    bulk_order = 0,
    tour_id,
  } = booking;

  const totalCost = tour_price * ticket_count;

  const handleProceed = (e) => {
    e.preventDefault();
    navigate(`/payment_confirmation`, {
      state: {
        booking_id,
        tour_id,
        ticket_count,
        check_in_date,
        check_out_date,
        bulk_order,
        totalCost,
      },
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="max-w-md p-6 bg-gray-100 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Booking Confirmation</h2>

        <div className="bg-gray-50 p-4 rounded-md mb-4">
          <p className="mb-2"><strong>Tour:</strong> {tour_name}</p>
          <p className="mb-2"><strong>Tickets:</strong> {ticket_count}</p>
          <p className="mb-2"><strong>Check-In Date:</strong> {formatDate(check_in_date)}</p>
          <p className="mb-2"><strong>Check-Out Date:</strong> {formatDate(check_out_date)}</p>

          {bulk_order > 0 && (
            <p className="mb-2"><strong>Bulk Order Quantity:</strong> {bulk_order}</p>
          )}

          <h3 className="text-lg font-semibold mt-4">
            Total Cost: <span className="text-blue-500">RM{totalCost.toFixed(2)}</span>
          </h3>

          <p className="text-gray-500 mt-4">Payment Instructions: Please make the payment to the bank account.</p>
        </div>

        <form onSubmit={handleProceed}>
          <button
            type="submit"
            className="w-full py-2 px-4 font-semibold text-white bg-blue-500 rounded-md hover:bg-blue-600 transition">
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookConfirmation;
