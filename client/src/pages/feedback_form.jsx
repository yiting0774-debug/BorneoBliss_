import React, { useState } from 'react';
import { FaChartColumn } from 'react-icons/fa6';
import axios from 'axios';

const FeedbackForm = ({ tourId, userId }) => {
    const [rating, setRating] = useState(1);
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // ✅ Corrected Axios syntax
            const response = await axios.post('http://localhost:5174/feedback_form', {
                user_id: userId,
                tour_id: tourId,
                rating,
                comment,
            });

            if (response.data.success) {
                setSuccess("Thank you for your feedback!");
                setError('');
                setRating(1);
                setComment('');
            } else {
                setError(response.data.message || "There was an error submitting your feedback. Please try again later.");
                setSuccess('');
            }
        } catch (err) {
            setError("An unexpected error occurred.");
            setSuccess('');
            console.error("Submission error:", err);
        }
    };

    return (
        <div>
            <h2>Provide Your Feedback</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {success && <p style={{ color: 'green' }}>{success}</p>}

            <form onSubmit={handleSubmit}>
                <label htmlFor="rating">Rating (1 to 5):</label><br />
                <input
                    type="number"
                    id="rating"
                    min="1"
                    max="5"
                    value={rating}
                    onChange={(e) => setRating(parseInt(e.target.value))}
                    required
                /><br /><br />

                <label htmlFor="comment">Your Feedback:</label><br />
                <textarea
                    id="comment"
                    rows="5"
                    cols="40"
                    value={comment}
                    style={style.textarea}
                    onChange={(e) => setComment(e.target.value)}
                    required
                ></textarea><br /><br />

                <button type="submit">
                    <FaChartColumn style={{ marginRight: '8px' }} />
                    Submit Feedback
                </button>
            </form>
        </div>
    );
};

export default FeedbackForm;

const style = {
    textarea: {
        border: '2px solid black',
    }
};
