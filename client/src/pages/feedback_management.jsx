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
            f.feedback_id === feedbackId
              ? { ...f, status: newStatus, admin_id: res.data.admin_id, admin_name: res.data.admin_name }
              : f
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

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case 'pending':
        return { backgroundColor: '#fff3cd', color: '#664d03', fontWeight: 600 };
      case 'approved':
        return { backgroundColor: '#d1e7dd', color: '#0f5132', fontWeight: 600 };
      case 'rejected':
        return { backgroundColor: '#f8d7da', color: '#842029', fontWeight: 600 };
      default:
        return {};
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const thStyle = {
    padding: '10px 12px',
    textAlign: 'left',
    fontWeight: '600',
    whiteSpace: 'nowrap'
  };

  const tdStyle = {
    padding: '10px 12px',
    borderBottom: '1px solid #ddd',
    verticalAlign: 'top',
    whiteSpace: 'normal',
    wordBreak: 'break-word'
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
      <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>
        📝 Manage Feedback
      </h2>
      {message.text && (
        <div style={{
          position: 'fixed',
          top: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1050,
          maxWidth: '600px',
          width: 'calc(100% - 40px)'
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

      <style>{`
        .feedback-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .feedback-actions select {
          padding: 6px 10px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-weight: 500;
          background-color: #fff;
          color: #333;
          transition: border-color 0.2s ease;
        }

        .feedback-actions button {
          padding: 6px 12px;
          background-color: #dc3545;
          color: #fff;
          border: none;
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .feedback-actions button:hover {
          background-color: #bb2d3b;
        }
      `}</style>

      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
        <table className="w-full text-sm text-left table-auto">
          <thead className="bg-blue-800 text-white">
            <tr>
              {[
                '#','ID', 'User', 'Tour', 'Rating', 'Comment',
                'Date', 'Status', 'Managed By', 'Actions'
              ].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {feedbacks.length > 0 ? (
              feedbacks.map((fb,index) => (
                <tr key={fb.feedback_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{fb.feedback_id}</td>
                  <td className="px-4 py-3">{fb.user_name}</td>
                  <td className="px-4 py-3">{fb.tour_name}</td>
                  <td className="px-4 py-3">{fb.rating}</td>
                  <td className="px-4 py-3">{fb.comment}</td>
                  <td className="px-4 py-3">{formatDate(fb.rating_date)}</td>
                  <td className={`px-4 py-3 font-bold rounded-md ${
                    fb.status === 'approved'
                      ? 'text-green-700'
                      : fb.status === 'rejected'
                      ? 'text-red-600'
                      : 'text-gray-700'
                  }`}>
                    {fb.status.charAt(0).toUpperCase() + fb.status.slice(1)}
                  </td>
                  <td className="px-4 py-3">{fb.admin_name || '-'}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap items-center gap-2">
                      {fb.status === "pending" ? (
                        <select
                          onChange={(e) => handleStatusUpdate(fb.feedback_id, e.target.value)}
                          className="px-3 py-1 border border-gray-300 rounded-md font-medium bg-white cursor-pointer"
                        >
                          <option value="" disabled>Pending</option>
                          <option value="approved">Approve</option>
                          <option value="rejected">Reject</option>
                        </select>
                      ) : (
                        <span className="font-bold text-green-700">Successful</span>
                      )}
                      <button
                        onClick={() => handleDelete(fb.feedback_id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md font-medium transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center px-4 py-5 text-gray-500">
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

export default ManageFeedback;