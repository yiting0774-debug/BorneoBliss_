// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate, useParams } from 'react-router-dom';

// const BookTour = () => {
//   const { id } = useParams();
//   const [tours, setTours] = useState([]);
//   const [registrationId, setRegistrationId] = useState(null);
//   const [error, setError] = useState('');
//   const [message, setMessage] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [formData, setFormData] = useState({ 
//     tour_id: '',
//     ticket_count: '',
//     check_in_date: '',
//     check_out_date: '',
//     bulk_order: 0, 
//   });

//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchUserAndTours = async () => {
//       try {
//         const userRes = await axios.get(`http://localhost:5174/book_tour`, {
//           withCredentials: true // ✅ Include credentials for session
//         });
//         if (userRes.data.success) {
//           setRegistrationId(userRes.data.account_type);
//           if (!sessionStorage.getItem('user_id')) {
//             sessionStorage.setItem('user_id', id);
//           }
//         } else {
//           throw new Error(userRes.data.message || 'Failed to fetch user registration ID');
//         }
//       } catch (err) {
//         setError('Failed to fetch user registration info');
//         return;
//       }

//       try {
//         const toursRes = await axios.get('http://localhost:5174/manage_tour', {
//           withCredentials: true // ✅ Include credentials
//         });
//         if (Array.isArray(toursRes.data)) {
//           setTours(toursRes.data);
//         } else if (toursRes.data.success && toursRes.data.tours) {
//           setTours(toursRes.data.tours);
//         } else {
//           throw new Error('Invalid tours data format');
//         }
//       } catch (err) {
//         setError('Failed to fetch tours');
//       }
//     };
//     fetchUserAndTours();
//   }, [id]);

//   useEffect(() => {
//     const ticketNum = Number(formData.ticket_count);
//     if (registrationId === 2 && ticketNum >= 15) {
//       setFormData((prev) => ({
//         ...prev,
//         bulk_order: 1,
//       }));
//     } else {
//       setFormData((prev) => ({
//         ...prev,
//         bulk_order: 0,
//       }));
//     }
//   }, [formData.ticket_count, registrationId]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const ticketNum = Number(formData.ticket_count);

//     if (registrationId === 1 && ticketNum > 15) {
//       setMessage({ type: 'error', content: 'You can only book up to 15 tickets for personal accounts.' });
//       return;
//     }

//     if (registrationId === 2 && ticketNum < 15) {
//       setMessage({ type: 'error', content: 'You must book at least 15 tickets for bulk accounts.' });
//       return;
//     }

//     if (!formData.tour_id ||
//         !formData.ticket_count ||
//         !formData.check_in_date ||
//         !formData.check_out_date) {
//       setMessage({ type: 'error', content: 'Please fill in all required fields.' });
//       return;
//     }

//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     const checkIn = new Date(formData.check_in_date);
//     const checkOut = new Date(formData.check_out_date);

//     if (checkIn < today) {
//       alert('Check-in cannot be before today.');
//       return;
//     }

//     if (checkOut <= checkIn) {
//       alert('Check-out must be after Check-in.');
//       return;
//     }

//     const storedUserId = sessionStorage.getItem('user_id');
//     if (!storedUserId) {
//       setMessage({ type: 'error', content: 'User not logged in.' });
//       return;
//     }

//     const bookingData = {
//       user_id: id,
//       tour_id: formData.tour_id,
//       ticket_count: ticketNum,
//       check_in_date: formData.check_in_date,
//       check_out_date: formData.check_out_date,
//       bulk_order: formData.bulk_order,
//     };

//     setLoading(true);
//     try {
//       const response = await axios.post(
//         `http://localhost:5174/book_tour`,
//         bookingData,
//         { withCredentials: true } 
//       );
//       if (response.data.success) {
//         setMessage({ type: 'success', content: 'Tour booked successfully!' });
//         setTimeout(() => {
//         navigate(`/book_confirmation`, { state: { booking_id: response.data.booking_id }});
//         }, 2000);
//       } else {
//         setMessage({ type: 'error', content: response.data.message || 'Tour booking error!' });
//       }
//     } catch (error) {
//       setMessage({ type: 'error', content: 'An error occurred while booking the tour.' });
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   return (
//     <div>
//       <h2>Book Tour</h2>
//       {error && <p style={{ color: 'red' }}>{error}</p>}
//       {message && <p style={{ color: message.type === 'error' ? 'red' : 'green' }}>{message.content}</p>}

//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Tour</label>
//           <select name="tour_id" value={formData.tour_id} onChange={handleChange} style={styles.input}>
//             <option value="">-- Select a Tour --</option>
//             {tours.map((tour) => (
//               <option
//                 key={tour.tour_id ?? tour.id ?? tour._id ?? Math.random()}
//                 value={tour.tour_id ?? tour.id ?? tour._id ?? ''}>
//                 {tour.tour_name ?? tour.name ?? 'Unnamed Tour'}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div>
//           <label>Ticket Count</label>
//           <input
//             type="number"
//             name="ticket_count"
//             value={formData.ticket_count}
//             onChange={handleChange}
//              min="0"
//             style={styles.input}
//           />
//         </div>

//         <div>
//           <label>Check-in Date</label>
//           <input
//             type="date"
//             name="check_in_date"
//             value={formData.check_in_date}
//             onChange={handleChange}
//             style={styles.input}
//           />
//         </div>

//         <div>
//           <label>Check-out Date</label>
//           <input
//             type="date"
//             name="check_out_date"
//             value={formData.check_out_date}
//             onChange={handleChange}
//             style={styles.input}
//           />
//         </div>

//         <button type="submit" disabled={loading} style={styles.button}>
//           {loading ? 'Booking...' : 'Book Tour'}
//         </button>
//       </form>
//     </div>
//   );
// };

// const styles = {
//   input: {
//     border: '1px solid black',
//     padding: '10px',
//     width: '100%',
//     marginBottom: '15px',
//   },
//   button: {
//     backgroundColor: '#4CAF50',
//     color: 'white',
//     border: 'none',
//     padding: '10px 20px',
//     cursor: 'pointer',
//     fontSize: '16px',
//     width: '100%',
//     marginTop: '20px',
//   },
// };

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const BookTour = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tours, setTours] = useState([]);
  const [registrationId, setRegistrationId] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    tour_id: '',
    ticket_count: '',
    check_in_date: '',
    check_out_date: '',
    bulk_order: 0,
  });

  useEffect(() => {
    const fetchUserAndTours = async () => {
      try {
        const userRes = await axios.get(`http://localhost:5174/book_tour`, {
          withCredentials: true,
        });
        if (userRes.data.success) {
          setRegistrationId(userRes.data.account_type);
          if (!sessionStorage.getItem('user_id')) {
            sessionStorage.setItem('user_id', id);
          }
        } else {
          throw new Error(userRes.data.message);
        }
      } catch (err) {
        setError('Failed to fetch user registration info');
        return;
      }

      try {
        const toursRes = await axios.get('http://localhost:5174/manage_tour', {
          withCredentials: true,
        });
        const data = toursRes.data.tours || toursRes.data;
        if (Array.isArray(data)) {
          setTours(data);
        } else {
          throw new Error();
        }
      } catch {
        setError('Failed to fetch tours');
      }
    };
    fetchUserAndTours();
  }, [id]);

  useEffect(() => {
    const ticketNum = Number(formData.ticket_count);
    if (registrationId === 2 && ticketNum >= 15) {
      setFormData((prev) => ({ ...prev, bulk_order: 1 }));
    } else {
      setFormData((prev) => ({ ...prev, bulk_order: 0 }));
    }
  }, [formData.ticket_count, registrationId]);

  useEffect(() => {
    if (message?.text) {
      const timer = setTimeout(() => setMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ticketNum = Number(formData.ticket_count);

    if (registrationId === 1 && ticketNum > 15) {
      return setMessage({ type: 'error', text: 'Personal account: max 15 tickets.' });
    }

    if (registrationId === 2 && ticketNum < 15) {
      return setMessage({ type: 'error', text: 'Bulk account: minimum 15 tickets.' });
    }

    if (!formData.tour_id || !formData.ticket_count || !formData.check_in_date || !formData.check_out_date) {
      return setMessage({ type: 'error', text: 'Please fill in all fields.' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkIn = new Date(formData.check_in_date);
    const checkOut = new Date(formData.check_out_date);

    if (checkIn < today) return alert('Check-in cannot be before today.');
    if (checkOut <= checkIn) return alert('Check-out must be after Check-in.');

    const storedUserId = sessionStorage.getItem('user_id');
    if (!storedUserId) return setMessage({ type: 'error', text: 'User not logged in.' });

    const bookingData = {
      user_id: id,
      tour_id: formData.tour_id,
      ticket_count: ticketNum,
      check_in_date: formData.check_in_date,
      check_out_date: formData.check_out_date,
      bulk_order: formData.bulk_order,
    };

    setLoading(true);
    try {
      const response = await axios.post(`http://localhost:5174/book_tour`, bookingData, {
        withCredentials: true,
      });

      if (response.data.success) {
        setMessage({ type: 'success', text: 'Tour booked successfully!' });
        setTimeout(() => {
          navigate(`/book_confirmation`, { state: { booking_id: response.data.booking_id } });
        }, 2000);
      } else {
        setMessage({ type: 'error', text: response.data.message || 'Booking failed.' });
      }
    } catch {
      setMessage({ type: 'error', text: 'An error occurred during booking.' });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div style={styles.container}>
      <h2 style={styles.header}>📅 Book a Tour</h2>
      {error && <div style={styles.error}>{error}</div>}

      {/* SVG Icon Definitions */}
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

      {/* Floating Alert */}
      {message?.text && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 w-full max-w-md z-50">
          <div
            className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-md border ${
              message.type === 'success'
                ? 'bg-green-100 text-green-800 border-green-300'
                : 'bg-red-100 text-red-800 border-red-300'
            }`}
          >
            <svg className="bi" width="20" height="20" role="img" aria-label="icon">
              <use
                xlinkHref={
                  message.type === 'success'
                    ? '#check-circle-fill'
                    : '#exclamation-triangle-fill'
                }
              />
            </svg>
            <span className="font-medium">{message.text}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Select Tour</label>
        <select
          name="tour_id"
          value={formData.tour_id}
          onChange={handleChange}
          style={styles.input}
          required
        >
          <option value="">-- Choose a tour --</option>
          {tours.map((tour) => (
            <option key={tour.tour_id} value={tour.tour_id}>
              {tour.tour_name || tour.name}
            </option>
          ))}
        </select>

        <label style={styles.label}>Ticket Count</label>
        <input
          type="number"
          name="ticket_count"
          value={formData.ticket_count}
          onChange={handleChange}
          min="1"
          style={styles.input}
          required
        />

        <label style={styles.label}>Check-in Date</label>
        <input
          type="date"
          name="check_in_date"
          value={formData.check_in_date}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <label style={styles.label}>Check-out Date</label>
        <input
          type="date"
          name="check_out_date"
          value={formData.check_out_date}
          onChange={handleChange}
          style={styles.input}
          required
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            ...styles.button,
            backgroundColor: loading ? '#6c757d' : '#007bff',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Booking...' : 'Book Now'}
        </button>
      </form>
    </div>
  );
};
const styles = {
  container: {
    maxWidth: '640px',
    margin: '40px auto',
    padding: '30px 25px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.07)',
    fontFamily: 'Inter, sans-serif',
  },
  header: {
    fontSize: '28px',
    marginBottom: '25px',
    textAlign: 'center',
    fontWeight: '600',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  label: {
    fontWeight: '500',
    color: '#444',
    marginBottom: '5px',
    fontSize: '15px',
  },
  input: {
    padding: '12px 14px',
    fontSize: '15px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    outline: 'none',
    backgroundColor: '#fafafa',
  },
  button: {
    padding: '14px',
    fontSize: '16px',
    fontWeight: '600',
    borderRadius: '6px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    transition: 'background-color 0.3s, transform 0.2s',
  },
  error: {
    backgroundColor: '#ffe0e0',
    color: '#a30000',
    padding: '10px 15px',
    borderRadius: '6px',
    textAlign: 'center',
    fontWeight: '500',
    fontSize: '14px',
    marginBottom: '15px',
  },
};

export default BookTour;