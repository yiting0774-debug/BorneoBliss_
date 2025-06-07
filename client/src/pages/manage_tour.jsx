// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom'; // For better navigation
// import { FaChartColumn } from 'react-icons/fa6';

// const ManageTours = () => {
//     const [tours, setTours] = useState([]);
//     const [message, setMessage] = useState(""); 
//     const navigate = useNavigate(); // React Router's navigate function

//     useEffect(() => {
//         const fetchTours = async () => {
//             try {
//                 const response = await fetch('http://localhost:5174/manage_tour'); 
//                 const data = await response.json();
//                 setTours(data);
//             } catch (error) {
//                 console.error('Error fetching tours:', error);
//                 setMessage('Error fetching tours.');
//             }
//         };

//         fetchTours();
//     }, []);

//     const handleDelete = async (tourId) => {
//     if (window.confirm('Are you sure you want to delete this tour?')) {
//         try {
//         const response = await fetch(`http://localhost:5174/delete_tour?id=${tourId}`, {
//             method: 'GET',
//         });

//         const result = await response.text(); // Capture response from backend
//         if (response.ok) {
//             setTours(tours.filter(tour => tour.tour_id !== tourId)); // Update UI after deletion
//             setMessage('Tour deleted successfully.');
//         } else {
//             setMessage(result); // Show the error message from backend
//         }
//         } catch (error) {
//         console.error('Error deleting tour:', error);
//         setMessage('Error deleting tour.');
//         }
//     }
//     };

//     return (
//         <div>
//             <h2>Manage Tours</h2>

//             {/* Display message if any */}
//             {message && <p>{message}</p>}

//             <button 
//                 onClick={() => navigate('/add_tour')} // Use navigate from react-router-dom
//                 className="btn"
//             >
//                 Add New Tour
//             </button>

//             <table>
//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Name</th>
//                         <th>Description</th>
//                         <th>Price</th>
//                         <th>Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {tours.length > 0 ? (
//                         tours.map(tour => (
//                             <tr key={tour.tour_id}>
//                                 <td>{tour.tour_id}</td>
//                                 <td>{tour.name}</td>
//                                 <td>{tour.description}</td>
//                                 <td>{tour.price}</td>
//                                 <td>
//                                     <button 
//                                         onClick={() => navigate(`/edit_tour/${tour.tour_id}`)} // Using navigate for client-side routing
//                                     >
//                                         Edit
//                                     </button>
//                                     |
//                                     <button 
//                                         onClick={() => handleDelete(tour.tour_id)}
//                                         style={{ backgroundColor: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}
//                                     >
//                                         Delete
//                                     </button>
//                                 </td>
//                             </tr>
//                         ))
//                     ) : (
//                         <tr>
//                             <td colSpan="5">No tours available.</td>
//                         </tr>
//                     )}
//                 </tbody>
//             </table>
//         </div>
//     );
// };
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMoreVertical } from 'react-icons/fi'; // Stylish dropdown icon

const ManageTours = () => {
    const [tours, setTours] = useState([]);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const fetchTours = async () => {
            try {
                const response = await fetch('http://localhost:5174/manage_tour');
                const data = await response.json();
                setTours(data);
            } catch (error) {
                console.error('Error fetching tours:', error);
                setMessage('Error fetching tours.');
            }
        };
        fetchTours();
    }, []);

    const handleDelete = async (tourId) => {
        if (window.confirm('Are you sure you want to delete this tour?')) {
            try {
                const response = await fetch(`http://localhost:5174/delete_tour?id=${tourId}`, {
                    method: 'GET',
                });

                const result = await response.text();
                if (response.ok) {
                    setTours(tours.filter(tour => tour.tour_id !== tourId));
                    setMessage('Tour deleted successfully.');
                } else {
                    setMessage(result);
                }
            } catch (error) {
                console.error('Error deleting tour:', error);
                setMessage('Error deleting tour.');
            }
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <style>{`
                table {
                    width: 100%;
                    border-collapse: collapse;
                    background-color: #ffffff;
                    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
                    border-radius: 8px;
                    overflow: hidden;
                    font-family: 'Segoe UI', sans-serif;
                }

                th, td {
                    padding: 14px 20px;
                    text-align: left;
                    border: 1px solid #2565AE;
                }

                th {
                    background-color: #2565AE; 
                    color: #333;
                    font-weight: 600;
                }
                td {
                    background-color: #D5F3FE; 
                    font-weight: 600;
                }

                .dropdown {
                    position: relative;
                    display: inline-block;
                }

                .dropbtn {
                    background-color: transparent;
                    border: none;
                    font-size: 20px;
                    cursor: pointer;
                    color: #333;
                }

                /* UPDATED: Dropdown opens to the right side */
                .dropdown-content {
                    display: none;
                    position: absolute;
                    top: 0;             /* Align top with button */
                    left: 100%;         /* Position to the right of button */
                    background-color: white;
                    min-width: 140px;
                    border: 1px solid #ddd;
                    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
                    z-index: 1;
                    border-radius: 6px;
                }

                .dropdown-content button {
                    width: 100%;
                    padding: 10px 16px;
                    background: none;
                    border: none;
                    text-align: left;
                    cursor: pointer;
                    font-size: 14px;
                    color: #333;
                }

                .dropdown-content button:hover {
                    background-color: #f5f5f5;
                }

                .dropdown:hover .dropdown-content {
                    display: block;
                }

                h2 {
                    margin-bottom: 10px;
                    font-size: 24px;
                    color: #222;
                }

                .message {
                    margin-bottom: 16px;
                    color: red;
                    font-weight: 500;
                }

                .add-button {
                    margin-bottom: 20px;
                    padding: 8px 16px;
                    background-color: #2565AE;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-size: 16px;
                }

                .add-button:hover {
                    background-color: #1a4e7a;
                }

                /* Optional: widen last column for dropdown */
                td:last-child {
                    position: relative;
                    min-width: 160px;
                }
            `}</style>

            <h2>Manage Tours</h2>

            <button className="add-button" onClick={() => navigate('/add_tour')}>
                ➕ Add
            </button>

            {message && <p className="message">{message}</p>}

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Description</th>
                        <th>Price</th>
                        <th>Options</th>
                    </tr>
                </thead>
                <tbody>
                    {tours.length > 0 ? (
                        tours.map(tour => (
                            <tr key={tour.tour_id}>
                                <td>{tour.tour_id}</td>
                                <td>{tour.name}</td>
                                <td>{tour.description}</td>
                                <td>${tour.price}</td>
                                <td>
                                    <div className="dropdown">
                                        <button className="dropbtn">
                                            <FiMoreVertical />
                                        </button>
                                        <div className="dropdown-content">
                                            <button onClick={() => navigate(`/edit_tour/${tour.tour_id}`)}>✏️ Edit</button>
                                            <button onClick={() => handleDelete(tour.tour_id)}>🗑️ Delete</button>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" style={{ textAlign: 'center', color: '#666' }}>No tours available.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default ManageTours;
