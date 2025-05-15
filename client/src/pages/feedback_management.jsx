// feedback_management.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageFeedback = () => {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const response = await axios.get('/api/feedbacks_management');
                // Fix: Ensure we get the array from response
                const feedbackArray = Array.isArray(response.data) ? response.data : response.data.data;

                setFeedbacks(feedbackArray || []);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching feedbacks:', error);
                setLoading(false);
            }
        };

        fetchFeedbacks();
    }, []);

    // Handle status update
    const handleStatusUpdate = async (feedbackId, status) => {
        try {
            const response = await axios.post('/api/feedback_form', {
                feedback_id: feedbackId,
                status: status,
                update_status: true
            });

            if (response.data.success) {
                setFeedbacks(prev =>
                    prev.map(feedback =>
                        feedback.feedback_id === feedbackId
                            ? { ...feedback, status: status }
                            : feedback
                    )
                );
            } else {
                alert('Error updating status');
            }
        } catch (error) {
            console.error('Error updating feedback status:', error);
            alert('Failed to update status');
        }
    };

    // Handle delete feedback
    const handleDelete = async (feedbackId) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this feedback?');
        if (confirmDelete) {
            try {
                const response = await axios.post('/api/feedback_form', {
                    feedback_id: feedbackId,
                    delete_feedback: true
                });

                if (response.data.success) {
                    setFeedbacks(prev =>
                        prev.filter(feedback => feedback.feedback_id !== feedbackId)
                    );
                } else {
                    alert('Error deleting feedback');
                }
            } catch (error) {
                console.error('Error deleting feedback:', error);
                alert('Failed to delete feedback');
            }
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Manage Feedback</h1>

            <table style={{ width: '100%', borderCollapse: 'collapse', border: 'solid 2px black' }}>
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
                    {Array.isArray(feedbacks) && feedbacks.length > 0 ? (
                        feedbacks.map(feedback => (
                            <tr key={feedback.feedback_id}>
                                <td>{feedback.feedback_id}</td>
                                <td>{feedback.user_name}</td>
                                <td>{feedback.rating}</td>
                                <td>{feedback.comment}</td>
                                <td>{feedback.rating_date}</td>
                                <td>{feedback.status.charAt(0).toUpperCase() + feedback.status.slice(1)}</td>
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
                                        style={{ marginLeft: '10px' }}
                                        onClick={() => handleStatusUpdate(feedback.feedback_id, feedback.status)}
                                    >
                                        Update
                                    </button>
                                    <button
                                        style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}
                                        onClick={() => handleDelete(feedback.feedback_id)}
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
