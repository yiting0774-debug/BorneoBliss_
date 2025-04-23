import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FaChartColumn } from 'react-icons/fa6';

const ManageFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Fetch feedbacks from the backend when the component is mounted
  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const response = await fetch('/api/feedbacks');  // Assuming the backend route to fetch feedbacks
        const data = await response.json();
        setFeedbacks(data); // Assuming data is an array of feedback objects
      } catch (error) {
        console.error('Error fetching feedbacks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, []);

  const handleStatusUpdate = async (feedbackId, newStatus) => {
    try {
      const response = await fetch('/api/submit-feedback-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback_id: feedbackId, status: newStatus }),
      });

      if (response.ok) {
        setFeedbacks(prevFeedbacks =>
          prevFeedbacks.map(feedback =>
            feedback.feedback_id === feedbackId
              ? { ...feedback, status: newStatus }
              : feedback
          )
        );
      } else {
        alert('Error updating feedback status');
      }
    } catch (error) {
      console.error('Error updating feedback status:', error);
    }
  };

  const handleDeleteFeedback = async (feedbackId) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        const response = await fetch('/api/delete-feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ feedback_id: feedbackId }),
        });

        if (response.ok) {
          setFeedbacks(prevFeedbacks => prevFeedbacks.filter(feedback => feedback.feedback_id !== feedbackId));
        } else {
          alert('Error deleting feedback');
        }
      } catch (error) {
        console.error('Error deleting feedback:', error);
      }
    }
  };

  if (loading) {
    return <div>Loading feedback...</div>;
  }

  return (
    <div>
      <h1>Manage Feedback</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Rating</th>
            <th>Comment</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {feedbacks.length > 0 ? (
            feedbacks.map((feedback) => (
              <tr key={feedback.feedback_id}>
                <td>{feedback.feedback_id}</td>
                <td>{feedback.user_name}</td>
                <td>{feedback.rating}</td>
                <td>{feedback.comment}</td>
                <td>{feedback.rating_date}</td>
                <td>{feedback.status}</td>
                <td>
                  {/* Update Status Form */}
                  <select
                    value={feedback.status}
                    onChange={(e) => handleStatusUpdate(feedback.feedback_id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                  </select>
                  <button
                    onClick={() => handleStatusUpdate(feedback.feedback_id, feedback.status)}
                    style={{ marginLeft: '10px' }}
                  >
                    Update
                  </button>

                  {/* Delete Feedback Form */}
                  <button
                    onClick={() => handleDeleteFeedback(feedback.feedback_id)}
                    style={{ backgroundColor: 'red', color: 'white', marginLeft: '10px' }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7">No feedback available.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageFeedback;
