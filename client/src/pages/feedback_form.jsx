import React, { useState, useEffect } from 'react';
import { FaChartColumn } from 'react-icons/fa6';
import { FaStar, FaRegStar } from 'react-icons/fa';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const FeedbackForm = ({ onClose, onSubmitted }) => {
  const { id: tourId } = useParams();
  const [rating, setRating] = useState(1);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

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

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });

    if (!tourId || rating < 1 || rating > 5 || !comment.trim()) {
      setMessage({ text: 'Please provide a valid rating, comment, and tour ID.', type: 'error' });
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        'http://localhost:5174/feedback_form',
        { rating, comment, tour_id: tourId },
        { withCredentials: true }
      );

      if (res.data.success) {
        setMessage({ text: res.data.message || 'Thank you for your feedback!', type: 'success' });
        setRating(1);
        setComment('');
        if (onSubmitted) onSubmitted();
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
    <div className="flex items-center justify-center min-h-screen p-4 relative">
      <div className="relative w-full max-w-xl bg-blue-300 text-gray-800 rounded-xl p-8 shadow-lg">
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-black"
            aria-label="Close"
            title="Close"
          >
            ✕
          </button>
        )}

        <h2 className="text-2xl font-bold mb-2">We Value Your Opinion</h2>
        {user && (
          <p className="mb-4 text-lg">
            Welcome, <strong>{user.name}</strong>
          </p>
        )}

        {message.text && (
          <div
            className={`mb-4 p-3 rounded text-sm font-medium ${
              message.type === 'success'
                ? 'bg-green-100 text-green-800 border border-green-300'
                : 'bg-red-100 text-red-800 border border-red-300'
            }`}
          >
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-lg font-semibold mb-2">
              How was your experience with us?
            </label>
            <div className="flex justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((i) => {
                const filled = (hoverRating || rating) >= i;
                const Star = filled ? FaStar : FaRegStar;
                return (
                  <Star
                    key={i}
                    size={36}
                    className="text-yellow-400 cursor-pointer transition-transform duration-150 hover:scale-125"
                    onMouseEnter={() => setHoverRating(i)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(i)}
                  />
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="comment" className="block text-lg font-semibold mb-2">
              Kindly take a moment to tell us what you think.
            </label>
            <textarea
              id="comment"
              rows="5"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
              placeholder="Type your feedback here..."
              className="w-full p-3 text-gray-700 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white text-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? 'Submitting...' : (
              <>
                <FaChartColumn />
                Submit Feedback
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;