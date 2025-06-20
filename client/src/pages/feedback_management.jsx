import React, { useState, useEffect } from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5174',
  withCredentials: true // ⬅️ Required for cookies/session to be sent
});

const ManageFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await api.get('/feedback_management');
        setFeedbacks(res.data);
      } catch (err) {
        console.error('Error fetching feedbacks:', err);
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
    } else {
      alert(res.data.message || 'Error updating status');
    }
  } catch (err) {
    console.error('Error updating feedback:', err);
    alert('Failed to update status');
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
    } else {
      alert('Error deleting feedback');
    }
  } catch (err) {
    console.error('Error deleting feedback:', err);
    alert('Failed to delete feedback');
  }
};

  return (
    <div>
      <h1>Manage Feedback</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid black' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Rating</th>
            <th>Comment</th>
            <th>Date</th>
            <th>Status</th>
            <th>Managed By</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.length > 0 ? (
            feedbacks.map(feedback => (
              <tr key={feedback.feedback_id}>
                <td>{feedback.feedback_id}</td>
                <td>{feedback.user_name}</td>
                <td>{feedback.rating}</td>
                <td>{feedback.comment}</td>
                <td>{feedback.rating_date}</td>
                <td>{feedback.status}</td>
                <td>{feedback.admin_name || '-'}</td>
                <td>
                  <select
                    value={feedback.status}
                    onChange={(e) => handleStatusUpdate(feedback.feedback_id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <button
                    style={{ marginLeft: '10px', background: 'red', color: 'white' }}
                    onClick={() => handleDelete(feedback.feedback_id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No feedback available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageFeedback;
