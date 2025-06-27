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
    const base = {
      padding: '6px 10px',
      borderRadius: '6px',
      fontWeight: 500,
      display: 'inline-block',
      textTransform: 'capitalize'
    };
    switch (status.toLowerCase()) {
      case 'pending':
        return { ...base, backgroundColor: '#fff8e1', color: '#9a6d00' };
      case 'approved':
        return { ...base, backgroundColor: '#e6f4ea', color: '#207544' };
      case 'rejected':
        return { ...base, backgroundColor: '#fbeaea', color: '#b12c2c' };
      default:
        return base;
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Inter, sans-serif', backgroundColor: '#f9fafb' }}>
      <h2 style={{ color: '#1a1a1a', marginBottom: '20px', fontSize: '24px' }}>📋 Manage Feedback</h2>

      {message.text && (
        <div style={{
          backgroundColor: message.type === 'success' ? '#e6f4ea' : '#fdecea',
          color: message.type === 'success' ? '#2e7d32' : '#b71c1c',
          border: `1px solid ${message.type === 'success' ? '#c8e6c9' : '#f5c6cb'}`,
          padding: '12px 20px',
          borderRadius: '8px',
          marginBottom: '20px',
          maxWidth: '600px',
          fontSize: '15px',
          fontWeight: 500
        }}>
          {message.text}
        </div>
      )}

      <div style={{ overflowX: 'auto', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          minWidth: '1000px'
        }}>
          <thead>
            <tr style={{ backgroundColor: '#f1f5f9', color: '#333' }}>
              {['ID', 'User', 'Rating', 'Comment', 'Date', 'Status', 'Managed By', 'Actions'].map(header => (
                <th key={header} style={thStyle}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {feedbacks.length > 0 ? feedbacks.map(feedback => (
              <tr key={feedback.feedback_id} style={{ borderBottom: '1px solid #eee', backgroundColor: '#fff', transition: 'background 0.2s' }}>
                <td style={tdStyle}>{feedback.feedback_id}</td>
                <td style={tdStyle}>{feedback.user_name}</td>
                <td style={tdStyle}>{feedback.rating}</td>
                <td style={tdStyle}>{feedback.comment}</td>
                <td style={tdStyle}>{new Date(feedback.rating_date).toLocaleString()}</td>
                <td style={tdStyle}><span style={getStatusStyle(feedback.status)}>{feedback.status}</span></td>
                <td style={tdStyle}>{feedback.admin_name || '-'}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <select
                      value={feedback.status}
                      onChange={(e) => handleStatusUpdate(feedback.feedback_id, e.target.value)}
                      style={selectStyle}
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                    <button onClick={() => handleDelete(feedback.feedback_id)} style={deleteBtnStyle}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '20px', color: '#888' }}>No feedback available.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = {
  padding: '12px 16px',
  textAlign: 'left',
  fontSize: '14px',
  fontWeight: 600,
  whiteSpace: 'nowrap'
};

const tdStyle = {
  padding: '12px 16px',
  fontSize: '14px',
  verticalAlign: 'top',
  color: '#333'
};

const selectStyle = {
  padding: '6px 10px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  background: '#fff',
  fontSize: '14px',
  color: '#333',
  cursor: 'pointer'
};

const deleteBtnStyle = {
  padding: '6px 12px',
  backgroundColor: '#e53935',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontSize: '14px',
  cursor: 'pointer',
  transition: 'background 0.2s'
};

export default ManageFeedback;
