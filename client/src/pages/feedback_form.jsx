// import React, { useState, useEffect } from 'react';
// import { FaChartColumn } from 'react-icons/fa6';
// import axios from 'axios';
// import { useParams } from 'react-router-dom';

// const FeedbackForm = () => {
//     const { id } = useParams();
//     const [rating, setRating] = useState(1);
//     const [comment, setComment] = useState('');
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');

//     useEffect(() => {
//         const checkUser = async () => {
//             if (!id) {
//                 setError('Invalid tour ID.');
//                 return;
//             }

//             try {
//                 const response = await axios.get(`http://localhost:5174/feedback_form/${id}`);
//                 if (response.data.success) {
//                 } else {
//                     setError(response.data.message || 'User not found.');
//                 }
//             } catch (error) {
//                 console.error('Error fetching user:', error);
//                 setError('Failed to load user data.');
//             }
//         };

//         checkUser();
//     }, [id]);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError('');
//         setSuccess('');

//         if (!rating || !comment.trim()) {
//             setError('Please provide both a rating and a comment.');
//             return;
//         }

//         try {
//             const response = await axios.post(`http://localhost:5174/feedback_form/${id}`, {
//                 rating,
//                 comment,
//             });

//             if (response.data.success) {
//                 setSuccess('Thank you for your feedback!');
//                 setRating(1);
//                 setComment('');
//             } else {
//                 setError(response.data.message || 'Submission failed.');
//             }
//         } catch (err) {
//             console.error('Submission error:', err);
//             setError('An unexpected error occurred.');
//         }
//     };

//     return (
//         <div style={styles.container}>
//             <h2>Provide Your Feedback</h2>
//             {error && <p style={styles.error}>{error}</p>}
//             {success && <p style={styles.success}>{success}</p>}

//             <form onSubmit={handleSubmit}>
//                 <label htmlFor="rating">Rating (1 to 5):</label><br />
//                 <input
//                     type="number"
//                     id="rating"
//                     min="1"
//                     max="5"
//                     value={rating}
//                     onChange={(e) => setRating(parseInt(e.target.value))}
//                     required
//                 /><br /><br />

//                 <label htmlFor="comment">Your Feedback:</label><br />
//                 <textarea
//                     id="comment"
//                     rows="5"
//                     cols="40"
//                     value={comment}
//                     style={styles.textarea}
//                     onChange={(e) => setComment(e.target.value)}
//                     required
//                 ></textarea><br /><br />

//                 <button type="submit">
//                     <FaChartColumn style={{ marginRight: '8px' }} />
//                     Submit Feedback
//                 </button>
//             </form>
//         </div>
//     );
// };

// export default FeedbackForm;

// const styles = {
//     container: {
//         maxWidth: '500px',
//         margin: '0 auto',
//         padding: '20px',
//         border: '1px solid #ccc',
//         borderRadius: '10px',
//         backgroundColor: '#f9f9f9',
//     },
//     textarea: {
//         border: '2px solid black',
//         width: '100%',
//         padding: '10px',
//     },
//     error: {
//         color: 'red',
//     },
//     success: {
//         color: 'green',
//     },
// };
import React, { useState, useEffect } from 'react';
import { FaChartColumn } from 'react-icons/fa6';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const FeedbackForm = () => {
    const { id } = useParams();
    const [rating, setRating] = useState(1);
    const [comment, setComment] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const checkUser = async () => {
            if (!id) {
                setError('Invalid tour ID.');
                return;
            }

            try {
                const response = await axios.get(`http://localhost:5174/feedback_form/${id}`);
                if (response.data.success) {
                    setUser(response.data.user);
                } else {
                    setError(response.data.message || 'User not found.');
                }
            } catch (error) {
                console.error('Error fetching user:', error);
                setError('Failed to load user data.');
            }
        };

        checkUser();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (rating < 1 || rating > 5 || !comment.trim()) {
            setError('Please provide a valid rating (1–5) and a comment.');
            return;
        }

        try {
            setLoading(true);
            const response = await axios.post(`http://localhost:5174/feedback_form/${id}`, {
                rating,
                comment,
            });

            if (response.data.success) {
                setSuccess('Thank you for your feedback!');
                setRating(1);
                setComment('');
            } else {
                setError(response.data.message || 'Submission failed.');
            }
        } catch (err) {
            console.error('Submission error:', err);
            setError('An unexpected error occurred.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <h2>Provide Your Feedback</h2>
            {user && <p>Feedback for: <strong>{user.name}</strong></p>}
            {error && <p style={styles.error}>{error}</p>}
            {success && <p style={styles.success}>{success}</p>}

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
                    style={styles.textarea}
                    onChange={(e) => setComment(e.target.value)}
                    required
                ></textarea><br /><br />

                <button type="submit" disabled={loading}>
                    {loading ? 'Submitting...' : (
                        <>
                            <FaChartColumn style={{ marginRight: '8px' }} />
                            Submit Feedback
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default FeedbackForm;

const styles = {
    container: {
        maxWidth: '500px',
        margin: '0 auto',
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '10px',
        backgroundColor: '#f9f9f9',
    },
    textarea: {
        border: '2px solid black',
        width: '100%',
        padding: '10px',
    },
    error: {
        color: 'red',
    },
    success: {
        color: 'green',
    },
};
