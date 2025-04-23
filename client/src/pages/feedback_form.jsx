import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FaChartColumn } from 'react-icons/fa6';

const SubmitFeedback = () => {
    const { tour_id } = useParams();
    const [rating, setRating] = useState(1);
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const user_id = localStorage.getItem('user_id'); // Simulating session

    useEffect(() => {
        if (!tour_id || isNaN(tour_id)) {
            setError("Invalid tour ID. Please access this page through a proper link.");
        }
    }, [tour_id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user_id) {
            setError("You must be logged in to submit feedback.");
            return;
        }

        try {
            const response = await fetch('/api/feedback_form', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ user_id, tour_id: Number(tour_id), rating, comment }),
            });

            const data = await response.json();

            if (response.ok) {
                setSuccess("Thank you for your feedback!");
                setError('');
                setRating(1);
                setComment('');
            } else {
                setError(data.message || "There was an error submitting your feedback. Please try again later.");
                setSuccess('');
            }
        } catch (err) {
            setError("An unexpected error occurred.");
            setSuccess('');
        }
    };

    return (
        <div>
            <h2>Provide Your Feedback</h2>

            {/* Display error message */}
            {error && <p style={{ color: 'red' }}>{error}</p>}

            {/* Display success message */}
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
                    onChange={(e) => setComment(e.target.value)}
                    style={style.textarea}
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

export default SubmitFeedback;

const style = {
    textarea: {
        border: '2px solid black',
    }
};
