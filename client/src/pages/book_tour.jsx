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

// export default BookTour;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const BookTour = () => {
  const { id } = useParams();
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

  const navigate = useNavigate();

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ticketNum = Number(formData.ticket_count);

    if (registrationId === 1 && ticketNum > 15) {
      return setMessage({ type: 'error', content: 'Personal account: max 15 tickets.' });
    }

    if (registrationId === 2 && ticketNum < 15) {
      return setMessage({ type: 'error', content: 'Bulk account: minimum 15 tickets.' });
    }

    if (!formData.tour_id || !formData.ticket_count || !formData.check_in_date || !formData.check_out_date) {
      return setMessage({ type: 'error', content: 'Please fill in all fields.' });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkIn = new Date(formData.check_in_date);
    const checkOut = new Date(formData.check_out_date);

    if (checkIn < today) return alert('Check-in cannot be before today.');
    if (checkOut <= checkIn) return alert('Check-out must be after Check-in.');

    const storedUserId = sessionStorage.getItem('user_id');
    if (!storedUserId) return setMessage({ type: 'error', content: 'User not logged in.' });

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
        setMessage({ type: 'success', content: 'Tour booked successfully!' });
        setTimeout(() => {
          navigate(`/book_confirmation`, { state: { booking_id: response.data.booking_id } });
        }, 2000);
      } else {
        setMessage({ type: 'error', content: response.data.message || 'Booking failed.' });
      }
    } catch {
      setMessage({ type: 'error', content: 'An error occurred during booking.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>📅 Book a Tour</h2>
      {error && <div style={styles.error}>{error}</div>}
      {message && (
        <div
          style={{
            ...styles.alert,
            backgroundColor: message.type === 'error' ? '#f8d7da' : '#d1e7dd',
            color: message.type === 'error' ? '#842029' : '#0f5132',
            borderColor: message.type === 'error' ? '#f5c2c7' : '#badbcc',
          }}
        >
          {message.content}
        </div>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <label style={styles.label}>Select Tour</label>
        <select name="tour_id" value={formData.tour_id} onChange={handleChange} style={styles.input}>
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
        />

        <label style={styles.label}>Check-in Date</label>
        <input
          type="date"
          name="check_in_date"
          value={formData.check_in_date}
          onChange={handleChange}
          style={styles.input}
        />

        <label style={styles.label}>Check-out Date</label>
        <input
          type="date"
          name="check_out_date"
          value={formData.check_out_date}
          onChange={handleChange}
          style={styles.input}
        />

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? 'Booking...' : 'Book Now'}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    maxWidth: '500px',
    margin: '0 auto',
    fontFamily: 'Segoe UI, sans-serif',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
  },
  header: {
    textAlign: 'center',
    marginBottom: '25px',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  label: {
    fontWeight: 'bold',
    color: '#444',
  },
  input: {
    padding: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    fontSize: '16px',
  },
  button: {
    marginTop: '20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
  },
  alert: {
    padding: '12px',
    marginBottom: '20px',
    borderRadius: '6px',
    fontWeight: '500',
    border: '1px solid',
  },
  error: {
    backgroundColor: '#f8d7da',
    color: '#842029',
    border: '1px solid #f5c2c7',
    padding: '12px',
    marginBottom: '20px',
    borderRadius: '6px',
  },
};

export default BookTour;
