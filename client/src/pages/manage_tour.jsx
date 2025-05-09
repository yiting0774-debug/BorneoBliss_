import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // For better navigation
import { FaChartColumn } from 'react-icons/fa6';

const ManageTours = () => {
    const [tours, setTours] = useState([]);
    const [message, setMessage] = useState(""); // For displaying success/error messages
    const navigate = useNavigate(); // React Router's navigate function

    // Fetch the tours when the component mounts
    useEffect(() => {
        const fetchTours = async () => {
            try {
                const response = await fetch('http://localhost:5174/api/manage_tour'); // Ensure your API returns a list of all tours
                const data = await response.json();
                setTours(data);
            } catch (error) {
                console.error('Error fetching tours:', error);
                setMessage('Error fetching tours.');
            }
        };

        fetchTours();
    }, []);

    // Handle tour deletion
    const handleDelete = async (tourId) => {
        if (window.confirm('Are you sure you want to delete this tour?')) {
            try {
                const response = await fetch(`/api/tours/${tourId}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    setTours(tours.filter(tour => tour.tour_id !== tourId)); // Remove deleted tour from state
                    setMessage('Tour deleted successfully.');
                } else {
                    setMessage('Error deleting tour.');
                }
            } catch (error) {
                console.error('Error deleting tour:', error);
                setMessage('Error deleting tour.');
            }
        }
    };

    return (
        <div>
            <h2>Manage Tours</h2>

            {/* Display message if any */}
            {message && <p>{message}</p>}

            <button 
                onClick={() => navigate('/add_tour')} // Use navigate from react-router-dom
                className="btn"
            >
                Add New Tour
            </button>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {tours.length > 0 ? (
                        tours.map(tour => (
                            <tr key={tour.tour_id}>
                                <td>{tour.tour_id}</td>
                                <td>{tour.name}</td>
                                <td>{tour.description}</td>
                                <td>{tour.price}</td>
                                <td>
                                    <button 
                                        onClick={() => navigate(`/edit_tour/${tour.tour_id}`)} // Using navigate for client-side routing
                                    >
                                        Edit
                                    </button>
                                    |
                                    <button 
                                        onClick={() => handleDelete(tour.tour_id)}
                                        style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No tours available.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ManageTours;
