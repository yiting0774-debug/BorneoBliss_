// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import Cart from '../components/cart';

// export default function BookTour() {
//   const navigate = useNavigate();

//   const [storedTour, setStoredTour] = useState(null);
//   const [loadingInitial, setLoadingInitial] = useState(true);
//   const [initialError, setInitialError] = useState(null);

//   const [durationDays, setDurationDays] = useState(1);
//   const [formData, setFormData] = useState({
//     bookable_id: '',
//     ticket_count: 1,
//     check_in_date: '',
//     check_out_date: '',
//     booking_date: '',
//     bulk_order: 0,
//   });

//   const [registrationType, setRegistrationType] = useState(null);
//   const [error, setError] = useState('');
//   const [message, setMessage] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const [cartOpen, setCartOpen] = useState(false);
//   const [cartItems, setCartItems] = useState(() => {
//     const stored = localStorage.getItem("cartItems");
//     return stored ? JSON.parse(stored) : [];
//   });

//   const parsedDate = (d) => (d ? d.split('T')[0] : '');

//   useEffect(() => {
//     const loadBookingData = async () => {
//       try {
//         const restoreId = localStorage.getItem('restoreBookingId');

//         if (restoreId) {
//           const res = await axios.post('http://localhost:5174/book_confirmation', {
//             booking_id: restoreId,
//           });

//           if (res.data.success && res.data.booking) {
//             const booking = res.data.booking;

//             if (!booking.bookable_type && booking.bookable_id) {
//               const id = booking.bookable_id.toString();
//               booking.bookable_type = id.startsWith('pkg_') ? 'package' : 'tour';
//             }

//             setStoredTour(booking);
//             localStorage.removeItem('restoreBookingId');
//             return;
//           } else {
//             setInitialError('Failed to restore previous booking.');
//             return;
//           }
//         }

//         const selectedTourRaw = localStorage.getItem('selectedTour');
//         if (!selectedTourRaw) {
//           setInitialError('No booking data found. Please select a tour or package again.');
//           return;
//         }

//         const parsed = JSON.parse(selectedTourRaw);
//         const tourData = Array.isArray(parsed) ? parsed[0] : parsed;
//         setStoredTour(tourData);
//       } catch (error) {
//         console.error('Error loading booking data:', error);
//         setInitialError('Something went wrong while restoring booking data.');
//       } finally {
//         setLoadingInitial(false);
//       }
//     };

//     loadBookingData();
//   }, [navigate]);

//   useEffect(() => {
//     if (storedTour) {
//       const bookable_type = storedTour.bookable_type || 'tour';
//       const isPackage = bookable_type === 'package';
//       const isTour = bookable_type === 'tour';

//       setFormData({
//         bookable_id: storedTour.bookable_id || '',
//         ticket_count: storedTour.quantity || storedTour.ticket_count || 1,
//         check_in_date: isPackage ? parsedDate(storedTour.check_in_date) : '',
//         check_out_date: isPackage ? parsedDate(storedTour.check_out_date) : '',
//         booking_date: isTour ? parsedDate(storedTour.check_in_date) : '',
//         bulk_order: storedTour.bulk_order || 0,
//       });
//     }
//   }, [storedTour]);

//   useEffect(() => {
//     if (!storedTour) return;

//     const loadUserProfile = async () => {
//       try {
//         const res = await axios.get('http://localhost:5174/user/profile', {
//           withCredentials: true
//         });

//         if (res.data.success && res.data.user?.account_type) {
//           setRegistrationType(res.data.user.account_type);
//           sessionStorage.setItem('user_id', res.data.user.user_id);
//         } else {
//           setError('User not authorized. Please login again.');
//         }
//       } catch (err) {
//         console.error('Error loading user profile:', err);
//         setError('Unable to verify user session. Please login again.');
//       }
//     };

//     loadUserProfile();
//   }, [navigate, storedTour]);

//   useEffect(() => {
//     if (
//       storedTour?.bookable_type === 'package' &&
//       formData.bookable_id &&
//       formData.check_in_date
//     ) {
//       const fetchPackageDuration = async () => {
//         try {
//           const res = await axios.get(
//             `http://localhost:5174/packages/${formData.bookable_id}`
//           );
//           const duration = res.data.duration_days || 1;
//           setDurationDays(duration);

//           const checkIn = new Date(formData.check_in_date);
//           const checkOut = new Date(checkIn);
//           checkOut.setDate(checkIn.getDate() + duration);

//           setFormData((prev) => ({
//             ...prev,
//             check_out_date: checkOut.toISOString().split('T')[0],
//           }));
//         } catch (err) {
//           console.error('Error fetching package duration:', err);
//         }
//       };

//       fetchPackageDuration();
//     }
//   }, [formData.check_in_date, formData.bookable_id, storedTour?.bookable_type]);

//   useEffect(() => {
//     if (message?.text) {
//       const timer = setTimeout(() => setMessage(null), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === 'ticket_count') {
//       const count = Math.max(1, Number(value));
//       setFormData((prev) => ({ ...prev, [name]: count }));
//     } else {
//       setFormData((prev) => ({ ...prev, [name]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setMessage(null);

//     const ticketNum = Number(formData.ticket_count);
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     const checkIn = storedTour?.bookable_type === 'package'
//       ? new Date(formData.check_in_date)
//       : new Date(formData.booking_date);

//     if (!formData.bookable_id) {
//       return setMessage({ type: 'error', text: 'Missing booking ID. Please try again.' });
//     }

//     if (storedTour?.bookable_type === 'tour' && !formData.booking_date) {
//       return setMessage({ type: 'error', text: 'Please select a booking date.' });
//     }

//     if (
//       storedTour?.bookable_type === 'package' &&
//       (!formData.check_in_date || !formData.check_out_date)
//     ) {
//       return setMessage({ type: 'error', text: 'Please select check-in and check-out dates.' });
//     }

//     if (checkIn < today) {
//       return setMessage({ type: 'error', text: 'Booking date cannot be in the past.' });
//     }

//     const user_id = sessionStorage.getItem('user_id');
//     if (!user_id) {
//       return setMessage({ type: 'error', text: 'User session expired. Please login again.' });
//     }

//     if (registrationType === 1 && ticketNum > 15) {
//       return setMessage({
//         type: 'error',
//         text: 'Personal accounts can book maximum 15 tickets.'
//       });
//     }

//     if (registrationType === 2 && ticketNum < 15) {
//       return setMessage({
//         type: 'error',
//         text: 'Business accounts must book at least 15 tickets.'
//       });
//     }

//     const payload = {
//       bookable_id: formData.bookable_id,
//       bookable_type: storedTour?.bookable_type,
//       ticket_count: ticketNum,
//       check_in_date: storedTour?.bookable_type === 'package' ? formData.check_in_date : formData.booking_date,
//       check_out_date: storedTour?.bookable_type === 'package' ? formData.check_out_date : formData.booking_date,
//       bulk_order: registrationType === 2 && ticketNum >= 15 ? 1 : 0,
//     };

//     setLoading(true);

//     try {
//       const res = await axios.post(
//         'http://localhost:5174/book_tour',
//         payload,
//         { withCredentials: true }
//       );

//       if (res.data.success && res.data.booking_id) {
//         localStorage.removeItem('selectedTour');

//         setMessage({
//           type: 'success',
//           text: 'Booking successful! Redirecting...'
//         });

//         setTimeout(() => {
//           navigate('/book_confirmation', {
//             state: { booking_id: res.data.booking_id }
//           });
//         }, 1000);
//       } else {
//         setMessage({
//           type: 'error',
//           text: res.data.message || 'Booking failed. Please try again.'
//         });
//       }
//     } catch (err) {
//       console.error('Booking error:', err);
//       setMessage({
//         type: 'error',
//         text: 'An error occurred during booking. Please try again.'
//       });
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKeepShopping = () => {
//     sessionStorage.setItem('open_cart_after_login', 'true');

//     if (storedTour?.bookable_type === 'package') {
//       navigate(`/packages/${storedTour.bookable_id}`);
//     } else {
//       navigate(`/deals/${storedTour.bookable_id}`);
//     }
//   };

//   if (loadingInitial) {
//     return (
//       <div className="max-w-md w-full mx-auto my-10 p-6 bg-white rounded-xl shadow-xl text-center">
//         <p>Loading booking details...</p>
//       </div>
//     );
//   }

//   if (initialError) {
//     return (
//       <div className="max-w-md w-full mx-auto my-10 p-6 bg-white rounded-xl shadow-xl text-center">
//         <p className="text-red-600">{initialError}</p>
//         <button
//           onClick={() => navigate('/')}
//           className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           Return Home
//         </button>
//       </div>
//     );
//   }

//   const isLoginError = error?.toLowerCase().includes('login');
//   const unitPrice = parseFloat(storedTour?.price || 0);
//   const subtotal = (unitPrice * formData.ticket_count).toFixed(2);
//   const isPackage = storedTour?.bookable_type === 'package';

//   return (
//     <div className="max-w-md w-full mx-auto my-10 p-6 bg-white rounded-xl shadow-xl relative">
//       <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
//         📅 <span>{isPackage ? 'Package Booking' : 'Tour Booking'}</span>
//       </h2>

//       {error && (
//         <div className="bg-red-100 text-red-800 p-3 rounded mb-4 text-center">
//           {isLoginError ? (
//             <span>
//               User not authorized. Please{' '}
//               <a href="/registration" className="text-blue-600 underline font-medium">
//                 login
//               </a> again.
//             </span>
//           ) : (
//             error
//           )}
//         </div>
//       )}

//       {message?.text && (
//         <div className={`mb-4 p-3 text-center rounded ${message.type === 'error'
//           ? 'bg-red-100 text-red-700'
//           : 'bg-green-100 text-green-700'}`}>
//           {message.text}
//         </div>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-5">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             {isPackage ? 'Package Name' : 'Tour Name'}
//           </label>
//           <input
//             type="text"
//             value={storedTour?.name || '—'}
//             readOnly
//             disabled
//             className="w-full p-3 border border-gray-300 rounded-md bg-gray-100 text-gray-700"
//           />
//         </div>

//         <div className="text-sm text-gray-600">
//           <strong>Price per {isPackage ? 'Package' : 'Ticket'}:</strong> RM{unitPrice.toFixed(2)}
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Ticket Count</label>
//           <input
//             type="number"
//             name="ticket_count"
//             min="1"
//             value={formData.ticket_count}
//             onChange={handleChange}
//             required
//             className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
//           />
//         </div>

//         <div className="text-sm font-semibold">
//           <strong>Subtotal:</strong> RM{subtotal}
//         </div>

//         {!isPackage && (
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Booking Date</label>
//             <input
//               type="date"
//               name="booking_date"
//               value={formData.booking_date}
//               onChange={handleChange}
//               min={new Date().toISOString().split('T')[0]}
//               required
//               className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
//             />
//           </div>
//         )}

//         {isPackage && durationDays && (
//           <>
//             <div className="text-sm text-gray-600">
//               <strong>Duration:</strong> {durationDays} days {durationDays - 1} nights
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Check-in Date</label>
//               <input
//                 type="date"
//                 name="check_in_date"
//                 value={formData.check_in_date}
//                 onChange={handleChange}
//                 min={new Date().toISOString().split('T')[0]}
//                 required
//                 className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">Check-out Date</label>
//               <input
//                 type="date"
//                 name="check_out_date"
//                 value={formData.check_out_date}
//                 disabled
//                 className="w-full p-3 border border-gray-300 rounded-md bg-gray-100"
//               />
//             </div>
//           </>
//         )}

//         <button
//           type="submit"
//           disabled={loading || isLoginError}
//           className={`w-full py-3 rounded-md text-white font-semibold transition duration-200 ${loading || isLoginError
//             ? 'bg-gray-400 cursor-not-allowed'
//             : 'bg-blue-600 hover:bg-blue-700'}`}
//         >
//           {loading ? 'Processing...' : 'Book Now'}
//         </button>
//       </form>

//       <button
//         type="button"
//         onClick={handleKeepShopping}
//         className="w-full mt-4 py-2 px-4 rounded text-black border border-gray-400 hover:bg-gray-100"
//       >
//         KEEP SHOPPING
//       </button>

//       {cartOpen && <div className="fixed inset-0 bg-black opacity-40 z-30"></div>}

//       <Cart
//         isOpen={cartOpen}
//         onClose={() => setCartOpen(false)}
//         cartItems={cartItems}
//         setCartItems={setCartItems}
//       />
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cart from "../components/cart";

export default function BookTour() {
  const navigate = useNavigate();

  const [storedTour, setStoredTour] = useState(null);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [initialError, setInitialError] = useState(null);

  const [durationDays, setDurationDays] = useState(1);
  const [formData, setFormData] = useState({
    bookable_id: "",
    ticket_count: 1,
    check_in_date: "",
    check_out_date: "",
    booking_date: "",
    bulk_order: 0,
  });

  const [registrationType, setRegistrationType] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  });

  const parsedDate = (d) => (d ? d.split("T")[0] : "");

  useEffect(() => {
    const loadBookingData = async () => {
      try {
        const restoreId = localStorage.getItem("restoreBookingId");

        if (restoreId) {
          const res = await axios.post(
            "http://localhost:5174/book_confirmation",
            {
              booking_id: restoreId,
            }
          );

          if (res.data.success && res.data.booking) {
            const booking = res.data.booking;

            if (!booking.bookable_type && booking.bookable_id) {
              const id = booking.bookable_id.toString();
              booking.bookable_type = id.startsWith("pkg_")
                ? "package"
                : "tour";
            }

            setStoredTour(booking);
            localStorage.removeItem("restoreBookingId");
            return;
          } else {
            setInitialError("Failed to restore previous booking.");
            return;
          }
        }

        const selectedTourRaw = localStorage.getItem("selectedTour");
        if (!selectedTourRaw) {
          setInitialError(
            "No booking data found. Please select a tour or package again."
          );
          return;
        }

        const parsed = JSON.parse(selectedTourRaw);
        const tourData = Array.isArray(parsed) ? parsed[0] : parsed;
        setStoredTour(tourData);
      } catch (error) {
        console.error("Error loading booking data:", error);
        setInitialError("Something went wrong while restoring booking data.");
      } finally {
        setLoadingInitial(false);
      }
    };

    loadBookingData();
  }, [navigate]);

  useEffect(() => {
    if (storedTour) {
      const bookable_type = storedTour.bookable_type || "tour";
      const isPackage = bookable_type === "package";
      const isTour = bookable_type === "tour";

      setFormData({
        bookable_id: storedTour.bookable_id || "",
        ticket_count: storedTour.quantity || storedTour.ticket_count || 1,
        check_in_date: isPackage ? parsedDate(storedTour.check_in_date) : "",
        check_out_date: isPackage ? parsedDate(storedTour.check_out_date) : "",
        booking_date: isTour ? parsedDate(storedTour.check_in_date) : "",
        bulk_order: storedTour.bulk_order || 0,
      });
    }
  }, [storedTour]);

  useEffect(() => {
    if (!storedTour) return;

    const loadUserProfile = async () => {
      try {
        const res = await axios.get("http://localhost:5174/user/profile", {
          withCredentials: true,
        });

        if (res.data.success && res.data.user?.account_type) {
          setRegistrationType(res.data.user.account_type);
          sessionStorage.setItem("user_id", res.data.user.user_id);
        } else {
          setError("User not authorized. Please login again.");
        }
      } catch (err) {
        console.error("Error loading user profile:", err);
        setError("Unable to verify user session. Please login again.");
      }
    };

    loadUserProfile();
  }, [navigate, storedTour]);

  useEffect(() => {
    if (
      storedTour?.bookable_type === "package" &&
      formData.bookable_id &&
      formData.check_in_date
    ) {
      const fetchPackageDuration = async () => {
        try {
          const res = await axios.get(
            `http://localhost:5174/packages/${formData.bookable_id}`
          );
          const duration = res.data.duration_days || 1;
          setDurationDays(duration);

          const checkIn = new Date(formData.check_in_date);
          const checkOut = new Date(checkIn);
          checkOut.setDate(checkIn.getDate() + duration);

          setFormData((prev) => ({
            ...prev,
            check_out_date: checkOut.toISOString().split("T")[0],
          }));
        } catch (err) {
          console.error("Error fetching package duration:", err);
        }
      };

      fetchPackageDuration();
    }
  }, [formData.check_in_date, formData.bookable_id, storedTour?.bookable_type]);

  useEffect(() => {
    if (message?.text) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "ticket_count") {
      const count = Math.max(1, Number(value));
      setFormData((prev) => ({ ...prev, [name]: count }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage(null);

    const ticketNum = Number(formData.ticket_count);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const checkIn =
      storedTour?.bookable_type === "package"
        ? new Date(formData.check_in_date)
        : new Date(formData.booking_date);

    if (!formData.bookable_id) {
      return setMessage({
        type: "error",
        text: "Missing booking ID. Please try again.",
      });
    }

    if (storedTour?.bookable_type === "tour" && !formData.booking_date) {
      return setMessage({
        type: "error",
        text: "Please select a booking date.",
      });
    }

    if (
      storedTour?.bookable_type === "package" &&
      (!formData.check_in_date || !formData.check_out_date)
    ) {
      return setMessage({
        type: "error",
        text: "Please select check-in and check-out dates.",
      });
    }

    if (checkIn < today) {
      return setMessage({
        type: "error",
        text: "Booking date cannot be in the past.",
      });
    }

    const user_id = sessionStorage.getItem("user_id");
    if (!user_id) {
      return setMessage({
        type: "error",
        text: "User session expired. Please login again.",
      });
    }

    if (registrationType === 1 && ticketNum > 15) {
      return setMessage({
        type: "error",
        text: "Personal accounts can book a maximum of 15 tickets.",
      });
    }

    if (registrationType === 2 && ticketNum < 15) {
      return setMessage({
        type: "error",
        text: "Business accounts must book at least 15 tickets.",
      });
    }

    const payload = {
      bookable_id: formData.bookable_id,
      bookable_type: storedTour?.bookable_type,
      ticket_count: ticketNum,
      check_in_date:
        storedTour?.bookable_type === "package"
          ? formData.check_in_date
          : formData.booking_date,
      check_out_date:
        storedTour?.bookable_type === "package"
          ? formData.check_out_date
          : formData.booking_date,
      bulk_order: registrationType === 2 && ticketNum >= 15 ? 1 : 0,
    };

    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5174/book_tour", payload, {
        withCredentials: true,
      });

      if (res.data.success && res.data.booking_id) {
        localStorage.removeItem("selectedTour");

        setMessage({
          type: "success",
          text: "Booking successful! Redirecting...",
        });

        setTimeout(() => {
          navigate("/book_confirmation", {
            state: { booking_id: res.data.booking_id },
          });
        }, 1000);
      } else {
        setMessage({
          type: "error",
          text: res.data.message || "Booking failed. Please try again.",
        });
      }
    } catch (err) {
      console.error("Booking error:", err);
      setMessage({
        type: "error",
        text: "An error occurred during booking. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeepShopping = () => {
    sessionStorage.setItem("open_cart_after_login", "true");

    if (storedTour?.bookable_type === "package") {
      navigate(`/packages/${storedTour.bookable_id}`);
    } else {
      navigate(`/deals/${storedTour.bookable_id}`);
    }
  };

  if (loadingInitial) {
    return (
      <div className="max-w-md w-full mx-auto my-10 p-6 bg-white rounded-xl shadow-xl text-center">
        <p>Loading booking details...</p>
      </div>
    );
  }

  if (initialError) {
    return (
      <div className="max-w-md w-full mx-auto my-10 p-6 bg-white rounded-xl shadow-xl text-center">
        <p className="text-red-600">{initialError}</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Return Home
        </button>
      </div>
    );
  }

  const isLoginError = error?.toLowerCase().includes("login");
  const unitPrice = parseFloat(storedTour?.price || 0);
  const subtotal = (unitPrice * formData.ticket_count).toFixed(2);
  const isPackage = storedTour?.bookable_type === "package";

  return (
    <div className="max-w-md w-full mx-auto my-10 p-6 bg-white rounded-xl shadow-xl relative">
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
        📅 <span>{isPackage ? "Package Booking" : "Tour Booking"}</span>
      </h2>

      {error && (
        <div className="bg-red-100 text-red-800 p-3 rounded mb-4 text-center">
          {isLoginError ? (
            <span>
              User not authorized. Please{" "}
              <a
                href="/registration"
                className="text-blue-600 underline font-medium"
              >
                login
              </a>{" "}
              again.
            </span>
          ) : (
            error
          )}
        </div>
      )}

      {message?.text && (
        <div
          className={`mb-4 p-3 text-center rounded ${
            message.type === "error"
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {isPackage ? "Package Name" : "Tour Name"}
          </label>
          <input
            type="text"
            value={storedTour?.name || "—"}
            readOnly
            disabled
            className="w-full p-3 border border-gray-300 rounded-md bg-gray-100 text-gray-700"
          />
        </div>

        <div className="text-sm text-gray-600">
          <strong>Price per {isPackage ? "Package" : "Ticket"}:</strong> RM
          {unitPrice.toFixed(2)}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ticket Count
          </label>
          <input
            type="number"
            name="ticket_count"
            min="1"
            value={formData.ticket_count}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
          />
        </div>

        <div className="text-sm font-semibold">
          <strong>Subtotal:</strong> RM{subtotal}
        </div>

        {!isPackage && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Booking Date
            </label>
            <input
              type="date"
              name="booking_date"
              value={formData.booking_date}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
            />
          </div>
        )}

        {isPackage && durationDays && (
          <>
            <div className="text-sm text-gray-600">
              <strong>Duration:</strong> {durationDays} days {durationDays - 1}{" "}
              nights
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Check-in Date
              </label>
              <input
                type="date"
                name="check_in_date"
                value={formData.check_in_date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                required
                className="w-full p-3 border border-gray-300 rounded-md bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Check-out Date
              </label>
              <input
                type="date"
                name="check_out_date"
                value={formData.check_out_date}
                disabled
                className="w-full p-3 border border-gray-300 rounded-md bg-gray-100"
              />
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={loading || isLoginError}
          className={`w-full py-3 rounded-md text-white font-semibold transition duration-200 ${
            loading || isLoginError
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Processing..." : "Book Now"}
        </button>
      </form>

      <button
        type="button"
        onClick={handleKeepShopping}
        className="w-full mt-4 py-2 px-4 rounded text-black border border-gray-400 hover:bg-gray-100"
      >
        KEEP SHOPPING
      </button>

      {cartOpen && (
        <div className="fixed inset-0 bg-black opacity-40 z-30"></div>
      )}

      <Cart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />
    </div>
  );
}
