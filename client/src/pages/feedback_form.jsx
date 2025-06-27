// import React, { useState, useEffect } from 'react';
// import { FaChartColumn } from 'react-icons/fa6';
// import { FaStar, FaRegStar } from 'react-icons/fa';
// import axios from 'axios';

// const FeedbackForm = () => {
//   const [rating, setRating] = useState(1);
//   const [hoverRating, setHoverRating] = useState(0);
//   const [comment, setComment] = useState('');
//   const [message, setMessage] = useState({ text: '', type: '' });
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const fetchUser = async () => {
//       try {
//         const response = await axios.get('http://localhost:5174/feedback_form', {
//           withCredentials: true,
//         });
//         if (response.data.success) {
//           setUser(response.data.user);
//         } else {
//           setMessage({ text: response.data.message || 'User not found.', type: 'error' });
//         }
//       } catch (err) {
//         console.error('Error fetching user:', err);
//         setMessage({ text: err.response?.data?.message || 'Failed to load user data.', type: 'error' });
//       }
//     };
//     fetchUser();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage({ text: '', type: '' });

//     if (rating < 1 || rating > 5 || !comment.trim()) {
//       setMessage({ text: 'Please provide a valid rating (1–5) and a comment.', type: 'error' });
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await axios.post(
//         'http://localhost:5174/feedback_form',
//         { rating, comment },
//         { withCredentials: true }
//       );

//       if (response.data.success) {
//         setMessage({ text: response.data.message || 'Thank you for your feedback!', type: 'success' });
//         setRating(1);
//         setComment('');
//       } else {
//         setMessage({ text: response.data.message || 'Submission failed.', type: 'error' });
//       }
//     } catch (err) {
//       console.error('Submission error:', err);
//       setMessage({ text: err.response?.data?.message || 'An unexpected error occurred.', type: 'error' });
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={wrapperStyle}>
//       <div style={styles.container}>
//         <h2 style={styles.title}>We Value Your Opinion</h2>
//         {user && <p style={styles.welcome}>Welcome, <strong>{user.name}</strong></p>}

//         {message.text && (
//           <div style={{
//             position: 'fixed',
//             top: '20px',
//             left: '50%',
//             transform: 'translateX(-50%)',
//             zIndex: 1050,
//             maxWidth: '600px',
//             width: 'calc(100% - 40px)'
//           }}>
//             <div style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px',
//               borderRadius: '8px',
//               padding: '12px 16px',
//               fontSize: '16px',
//               fontWeight: '500',
//               boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
//               backgroundColor: message.type === 'success' ? '#d1e7dd' : '#f8d7da',
//               color: message.type === 'success' ? '#0f5132' : '#842029',
//               border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}`
//             }}>
//               <svg width="20" height="20" role="img" aria-label="icon">
//                 <use xlinkHref={`#${message.type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'}`} />
//               </svg>
//               <span>{message.text}</span>
//             </div>
//           </div>
//         )}

//         <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//           <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//             <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//               0 0 0-1.08.022L7.477 9.417 5.384 
//               7.323a.75.75 0 0 0-1.06 
//               1.06L6.97 11.03a.75.75 0 0 0 
//               1.079-.02l3.992-4.99a.75.75 0 0 
//               0-.01-1.05z" />
//           </symbol>
//           <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//             <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//               0L.165 13.233c-.457.778.091 
//               1.767.98 1.767h13.713c.889 0 
//               1.438-.99.98-1.767L8.982 
//               1.566zM8 5c.535 0 .954.462.9.995l-.35 
//               3.507a.552.552 0 0 1-1.1 
//               0L7.1 5.995A.905.905 0 0 1 8 
//               5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
//           </symbol>
//         </svg>

//         <form onSubmit={handleSubmit} style={styles.form}>
//           <div style={styles.field}>
//             <label style={styles.label}>How was your experience with us?</label>
//             <div style={styles.starContainer}>
//               {[1, 2, 3, 4, 5].map(i => {
//                 const filled = (hoverRating || rating) >= i;
//                 const Star = filled ? FaStar : FaRegStar;
//                 return (
//                   <Star
//                     key={i}
//                     className="star-icon"
//                     size={40}
//                     onMouseEnter={() => setHoverRating(i)}
//                     onMouseLeave={() => setHoverRating(0)}
//                     onClick={() => setRating(i)}
//                   />
//                 );
//               })}
//             </div>
//           </div>

//           <div style={styles.field}>
//             <label htmlFor="comment" style={styles.label}>
//               Kindly take a moment to tell us what you think.
//             </label>
//             <textarea
//               id="comment"
//               rows="5"
//               value={comment}
//               onChange={(e) => setComment(e.target.value)}
//               required
//               style={styles.textarea}
//             />
//           </div>

//           <button type="submit" disabled={loading} style={styles.button}>
//             {loading ? 'Submitting...' : (
//               <>
//                 <FaChartColumn style={{ marginRight: 8 }} />
//                 Submit Feedback
//               </>
//             )}
//           </button>
//         </form>

//         <style>{`
//           .star-icon {
//               margin: 0 4px;
//               cursor: pointer;
//               color: #ffd700;
//               transition: transform 0.2s ease;
//           }
//           .star-icon:hover {
//             transform: scale(1.4);
//           }
//         `}</style>
//       </div>
//     </div>
//   );
// };

// export default FeedbackForm;

// // Wrapper style
// const wrapperStyle = {
//   display:        'flex',
//   alignItems:     'center',
//   justifyContent: 'center',
//   minHeight:      '100vh',
//   padding:        '20px',
//   boxSizing:      'border-box'
// };

// const styles = {
//   container: {
//     width:          '500px',
//     padding:        '30px',
//     border:         '1px solid #ccc',
//     borderRadius:   '10px',
//     backgroundColor:'#b1dae7',
//     fontFamily:     'Trebuchet MS, sans-serif',
//     fontWeight:     900,
//     textAlign:      'center',
//     color:          '#1c2431',
//   },
//   title: {
//     marginBottom:   '16px',
//     fontWeight:     900,
//   },
//   welcome: {
//     marginBottom:   '20px',
//   },
//   form: {
//     display:        'flex',
//     flexDirection:  'column',
//     alignItems:     'center',
//   },
//   field: {
//     width:          '100%',
//     marginBottom:   '24px',
//   },
//   label: {
//     display:        'block',
//     marginBottom:   '12px',
//     fontWeight:     '500',
//     fontSize:       '16px',
//     color:          '#1c2431',
//     textAlign:      'center',
//   },
//   starContainer: {
//     display:        'flex',
//     justifyContent: 'center',
//     marginBottom:   '8px',
//   },
//   textarea: {
//     width:           '100%',
//     padding:         '12px',
//     fontSize:        '14px',
//     borderRadius:    '15px',
//     border:          '1px solid #ccc',
//     backgroundColor: 'rgba(227, 242, 253, 0.5)',
//     resize:          'vertical',
//     color:           '#708090',
//   },
//   button: {
//     padding:         '12px 20px',
//     fontSize:        '16px',
//     backgroundColor: '#2565AE',
//     color:           '#fff',
//     border:          'none',
//     borderRadius:    '25px',
//     cursor:          'pointer',
//     display:         'flex',
//     alignItems:      'center',
//     justifyContent:  'center',
//   }
// };

import React, { useState, useEffect } from 'react';
import { FaChartColumn } from 'react-icons/fa6';
import { FaStar, FaRegStar } from 'react-icons/fa';
import axios from 'axios';

const FeedbackForm = () => {
  const [rating, setRating] = useState(1);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch user on load
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('http://localhost:5174/feedback_form', {
          withCredentials: true,
        });
        if (res.data.success) {
          setUser(res.data.user);
        } else {
          setMessage({ text: res.data.message || 'User not found.', type: 'error' });
        }
      } catch (err) {
        setMessage({ text: err.response?.data?.message || 'Failed to load user data.', type: 'error' });
      }
    };
    fetchUser();
  }, []);

  // Auto-dismiss messages
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Submit feedback
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    if (rating < 1 || rating > 5 || !comment.trim()) {
      setMessage({ text: 'Please provide a valid rating and comment.', type: 'error' });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        'http://localhost:5174/feedback_form',
        { rating, comment },
        { withCredentials: true }
      );

      if (res.data.success) {
        setMessage({ text: res.data.message || 'Thank you for your feedback!', type: 'success' });
        setRating(1);
        setComment('');
      } else {
        setMessage({ text: res.data.message || 'Submission failed.', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: err.response?.data?.message || 'An unexpected error occurred.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={wrapperStyle}>
      <div style={styles.container}>
        <h2 style={styles.title}>We Value Your Opinion</h2>
        {user && <p style={styles.welcome}>Welcome, <strong>{user.name}</strong></p>}

        {/* SVG Icons */}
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

        {/* Message Popup */}
        {message.text && (
          <div style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1050,
            maxWidth: '600px',
            width: 'calc(100% - 40px)',
            transition: 'opacity 0.3s ease',
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '16px',
              fontWeight: '500',
              boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
              backgroundColor: message.type === 'success' ? '#d1e7dd' : '#f8d7da',
              color: message.type === 'success' ? '#0f5132' : '#842029',
              border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}`
            }}>
              <svg width="20" height="20" role="img" aria-label="icon">
                <use xlinkHref={`#${message.type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'}`} />
              </svg>
              <span>{message.text}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>How was your experience with us?</label>
            <div style={styles.starContainer}>
              {[1, 2, 3, 4, 5].map(i => {
                const filled = (hoverRating || rating) >= i;
                const Star = filled ? FaStar : FaRegStar;
                return (
                  <Star
                    key={i}
                    className="star-icon"
                    size={40}
                    onMouseEnter={() => setHoverRating(i)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(i)}
                  />
                );
              })}
            </div>
          </div>

          <div style={styles.field}>
            <label htmlFor="comment" style={styles.label}>
              Kindly take a moment to tell us what you think.
            </label>
            <textarea
              id="comment"
              rows="5"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              placeholder="Type your feedback here..."
              style={styles.textarea}
            />
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Submitting...' : (
              <>
                <FaChartColumn style={{ marginRight: 8 }} />
                Submit Feedback
              </>
            )}
          </button>
        </form>

        <style>{`
          .star-icon {
            margin: 0 4px;
            cursor: pointer;
            color: #f5b301;
            transition: transform 0.2s ease;
          }
          .star-icon:hover {
            transform: scale(1.4);
          }
        `}</style>
      </div>
    </div>
  );
};

export default FeedbackForm;

// Styles
const wrapperStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '100vh',
  padding: '20px',
  boxSizing: 'border-box'
};
const styles = {
  container: {
    width: '500px',
    padding: '30px',
    border: '1px solid #ccc',
    borderRadius: '15px',
    background: '#87CEFA',
    fontFamily: 'Trebuchet MS, sans-serif',
    fontWeight: 900,
    textAlign: 'center',
    color: '#1c2431',
    fontSize: '18px', 
  },
  title: {
    marginBottom: '16px',
    fontWeight: 900,
    fontSize: '26px', 
  },
  welcome: {
    marginBottom: '20px',
    fontSize: '18px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  field: {
    width: '100%',
    marginBottom: '24px',
  },
  label: {
    display: 'block',
    marginBottom: '12px',
    fontWeight: '600',
    fontSize: '18px', 
    color: '#1c2431',
    textAlign: 'center',
  },
  starContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '8px',
  },
  textarea: {
    width: '100%',
    padding: '14px',
    fontSize: '16px',
    borderRadius: '15px',
    border: '1px solid #bbb',
    backgroundColor: '#f9fdff',
    resize: 'vertical',
    color: '#333',
  },
  button: {
    padding: '14px 24px',
    fontSize: '18px',
    backgroundColor: '#0077b6',
    color: '#fff',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }
};
