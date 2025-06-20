// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const api = axios.create({
//   baseURL: 'http://localhost:5174',
//   withCredentials: true // ⬅️ Required for cookies/session to be sent
// });

// const ManageFeedback = () => {
//   const [feedbacks, setFeedbacks] = useState([]);

//   useEffect(() => {
//     const fetchFeedbacks = async () => {
//       try {
//         const res = await api.get('/feedback_management');
//         setFeedbacks(res.data);
//       } catch (err) {
//         console.error('Error fetching feedbacks:', err);
//       }
//     };

//     fetchFeedbacks();
//   }, []);
// const handleStatusUpdate = async (feedbackId, newStatus) => {
//   try {
//     const res = await api.post('/feedback_manage', {
//       feedback_id: feedbackId,
//       status: newStatus,
//       update_status: true
//     });

//     if (res.data.success) {
//       setFeedbacks(prev =>
//         prev.map(f =>
//           f.feedback_id === feedbackId ? { ...f, status: newStatus } : f
//         )
//       );
//     } else {
//       alert(res.data.message || 'Error updating status');
//     }
//   } catch (err) {
//     console.error('Error updating feedback:', err);
//     alert('Failed to update status');
//   }
// };

// const handleDelete = async (feedbackId) => {
//   if (!window.confirm('Are you sure you want to delete this feedback?')) return;

//   try {
//     const res = await api.post('/feedback_manage', {
//       feedback_id: feedbackId,
//       delete_feedback: true
//     });

//     if (res.data.success) {
//       setFeedbacks(prev => prev.filter(f => f.feedback_id !== feedbackId));
//     } else {
//       alert('Error deleting feedback');
//     }
//   } catch (err) {
//     console.error('Error deleting feedback:', err);
//     alert('Failed to delete feedback');
//   }
// };

//   return (
//     <div>
//       <h1>Manage Feedback</h1>
//       <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid black' }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>User</th>
//             <th>Rating</th>
//             <th>Comment</th>
//             <th>Date</th>
//             <th>Status</th>
//             <th>Managed By</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {feedbacks.length > 0 ? (
//             feedbacks.map(feedback => (
//               <tr key={feedback.feedback_id}>
//                 <td>{feedback.feedback_id}</td>
//                 <td>{feedback.user_name}</td>
//                 <td>{feedback.rating}</td>
//                 <td>{feedback.comment}</td>
//                 <td>{feedback.rating_date}</td>
//                 <td>{feedback.status}</td>
//                 <td>{feedback.admin_name || '-'}</td>
//                 <td>
//                   <select
//                     value={feedback.status}
//                     onChange={(e) => handleStatusUpdate(feedback.feedback_id, e.target.value)}
//                   >
//                     <option value="pending">Pending</option>
//                     <option value="approved">Approved</option>
//                     <option value="rejected">Rejected</option>
//                   </select>
//                   <button
//                     style={{ marginLeft: '10px', background: 'red', color: 'white' }}
//                     onClick={() => handleDelete(feedback.feedback_id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="8">No feedback available.</td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ManageFeedback;
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5174',
  withCredentials: true
});

const ManageFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await api.get('/feedback_management');
        setFeedbacks(res.data);
      } catch (err) {
        console.error('Error fetching feedbacks:', err);
        setMessage({ text: 'Failed to load feedbacks.', type: 'error' });
      }
    };

    fetchFeedbacks();
  }, []);

  const handleStatusUpdate = async (feedbackId, newStatus) => {
    try {
      const res = await api.post('/feedback_manage', {
        feedback_id: feedbackId,
        status: newStatus,
        update_status: true
      });

      if (res.data.success) {
        setFeedbacks(prev =>
          prev.map(f =>
            f.feedback_id === feedbackId ? { ...f, status: newStatus } : f
          )
        );
        setMessage({ text: 'Status updated successfully.', type: 'success' });
      } else {
        setMessage({ text: res.data.message || 'Error updating status', type: 'error' });
      }
    } catch (err) {
      console.error('Error updating feedback:', err);
      setMessage({ text: 'Failed to update status.', type: 'error' });
    }
  };

  const handleDelete = async (feedbackId) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) return;

    try {
      const res = await api.post('/feedback_manage', {
        feedback_id: feedbackId,
        delete_feedback: true
      });

      if (res.data.success) {
        setFeedbacks(prev => prev.filter(f => f.feedback_id !== feedbackId));
        setMessage({ text: 'Feedback deleted successfully.', type: 'success' });
      } else {
        setMessage({ text: 'Error deleting feedback.', type: 'error' });
      }
    } catch (err) {
      console.error('Error deleting feedback:', err);
      setMessage({ text: 'Failed to delete feedback.', type: 'error' });
    }
  };

  // Auto-dismiss alert
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
      <h1 style={{ marginBottom: '20px', color: '#333' }}>📝 Manage Feedback</h1>

{message.text && (
  <div
    style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 1050,
      maxWidth: '600px',
      width: 'calc(100% - 40px)',
    }}
  >
    <div
      style={{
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
        border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}`,
      }}
    >
      <svg width="20" height="20" role="img" aria-label="icon">
        <use xlinkHref={`#${message.type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'}`} />
      </svg>
      <span>{message.text}</span>
    </div>
  </div>
)}

{/* Include your SVG symbols once in the component or layout */}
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


      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          background: '#fff',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.06)',
          fontSize: '14px'
        }}>
          <thead style={{ backgroundColor: '#2565AE', color: '#fff' }}>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>User</th>
              <th style={thStyle}>Rating</th>
              <th style={thStyle}>Comment</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Managed By</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {feedbacks.length > 0 ? (
              feedbacks.map(feedback => (
                <tr key={feedback.feedback_id} style={{ backgroundColor: '#f4fbff' }}>
                  <td style={tdStyle}>{feedback.feedback_id}</td>
                  <td style={tdStyle}>{feedback.user_name}</td>
                  <td style={tdStyle}>{feedback.rating}</td>
                  <td style={tdStyle}>{feedback.comment}</td>
                  <td style={tdStyle}>{feedback.rating_date}</td>
                  <td style={tdStyle}>{feedback.status}</td>
                  <td style={tdStyle}>{feedback.admin_name || '-'}</td>
                  <td style={tdStyle}>
                    <select
                      value={feedback.status}
                      onChange={(e) => handleStatusUpdate(feedback.feedback_id, e.target.value)}
                      style={{
                        padding: '6px',
                        borderRadius: '5px',
                        marginRight: '10px'
                      }}
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                    <button
                      style={{
                        padding: '6px 10px',
                        background: '#dc3545',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}
                      onClick={() => handleDelete(feedback.feedback_id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '16px', color: '#666' }}>
                  No feedback available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = {
  padding: '12px',
  textAlign: 'left',
  fontWeight: '600'
};

const tdStyle = {
  padding: '10px',
  borderBottom: '1px solid #ddd'
};

export default ManageFeedback;
