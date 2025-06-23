// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FiMoreVertical } from 'react-icons/fi';

// const ManageTours = () => {
//   const [tours, setTours] = useState([]);
//   const [message, setMessage] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchTours = async () => {
//       try {
//         const response = await fetch('http://localhost:5174/manage_tour');
//         const data = await response.json();
//         setTours(data);
//       } catch (error) {
//         console.error('Error fetching tours:', error);
//         setMessage('Error fetching tours.');
//       }
//     };
//     fetchTours();
//   }, []);

//   const handleDelete = async (tourId) => {
//     if (window.confirm('Are you sure you want to delete this tour?')) {
//       try {
//         const response = await fetch(`http://localhost:5174/delete_tour?id=${tourId}`, {
//           method: 'GET',
//         });

//         const result = await response.text();
//         if (response.ok) {
//           setTours(tours.filter(tour => tour.tour_id !== tourId));
//           setMessage('Tour deleted successfully.');
//         } else {
//           setMessage(result);
//         }
//       } catch (error) {
//         console.error('Error deleting tour:', error);
//         setMessage('Error deleting tour.');
//       }
//     }
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <style>{`
//         table {
//           width: 100%;
//           border-collapse: collapse;
//           background-color: #ffffff;
//           box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
//           border-radius: 8px;
//           overflow: hidden;
//           font-family: 'Segoe UI', sans-serif;
//         }

//         th, td {
//           padding: 14px 20px;
//           text-align: left;
//           border: 1px solid #2565AE;
//         }

//         th {
//           background-color: #2565AE; 
//           color: #fff;
//           font-weight: 600;
//         }
//         td {
//           background-color: #D5F3FE; 
//           font-weight: 600;
//         }

//         .dropdown {
//           position: relative;
//           display: inline-block;
//         }

//         .dropbtn {
//           background-color: transparent;
//           border: none;
//           font-size: 20px;
//           cursor: pointer;
//           color: #333;
//         }

//         .dropdown-content {
//           display: none;
//           position: absolute;
//           top: 0;
//           left: 100%;
//           background-color: white;
//           min-width: 140px;
//           border: 1px solid #ddd;
//           box-shadow: 0 4px 8px rgba(0,0,0,0.1);
//           z-index: 1;
//           border-radius: 6px;
//         }

//         .dropdown-content button {
//           width: 100%;
//           padding: 10px 16px;
//           background: none;
//           border: none;
//           text-align: left;
//           cursor: pointer;
//           font-size: 14px;
//           color: #333;
//         }

//         .dropdown-content button:hover {
//           background-color: #f5f5f5;
//         }

//         .dropdown:hover .dropdown-content {
//           display: block;
//         }

//         h2 {
//           margin-bottom: 10px;
//           font-size: 24px;
//           color: #222;
//         }

//         .message {
//           margin-bottom: 16px;
//           color: red;
//           font-weight: 500;
//         }

//         .add-button {
//           margin-bottom: 20px;
//           padding: 8px 16px;
//           background-color: #2565AE;
//           color: white;
//           border: none;
//           border-radius: 5px;
//           cursor: pointer;
//           font-size: 16px;
//         }

//         .add-button:hover {
//           background-color: #1a4e7a;
//         }

//         td:last-child {
//           position: relative;
//           min-width: 160px;
//         }
//       `}</style>

//       <h2>Manage Tours</h2>

//       <button className="add-button" onClick={() => navigate('/add_tour')}>
//         ➕ Add
//       </button>

//       {message && <p className="message">{message}</p>}

//       <table>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Description</th>
//             <th>Price</th>
//             <th>Options</th>
//           </tr>
//         </thead>
//         <tbody>
//           {tours.length > 0 ? (
//             tours.map(tour => (
//               <tr key={tour.tour_id}>
//                 <td>{tour.tour_id}</td>
//                 <td>{tour.name}</td>
//                 <td>{tour.description}</td>
//                 <td>${tour.price}</td>
//                 <td>
//                   <div className="dropdown">
//                     <button className="dropbtn">
//                       <FiMoreVertical />
//                     </button>
//                     <div className="dropdown-content">
//                       <button
//                         onClick={() => {
//                           localStorage.setItem('edit_tour_id', tour.tour_id);
//                           navigate('/edit_tour');
//                         }}
//                       >
//                         ✏️ Edit
//                       </button>
//                       <button onClick={() => handleDelete(tour.tour_id)}>
//                         🗑️ Delete
//                       </button>
//                     </div>
//                   </div>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="5" style={{ textAlign: 'center', color: '#666' }}>
//                 No tours available.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// };

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMoreVertical } from 'react-icons/fi';

const ManageTours = () => {
  const [tours, setTours] = useState([]);
  const navigate = useNavigate();
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await fetch('http://localhost:5174/manage_tour');
        const data = await response.json();
        setTours(data);
      } catch (error) {
        console.error('Error fetching tours:', error);
        setMessage({ text: 'Error fetching tours.', type: 'error' });
      }
    };
    fetchTours();
  }, []);

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const handleDelete = async (tourId) => {
    if (window.confirm('Are you sure you want to delete this tour?')) {
      try {
        const response = await fetch(`http://localhost:5174/delete_tour?id=${tourId}`, {
          method: 'GET',
        });

        const result = await response.text();
        if (response.ok) {
          setTours(tours.filter(tour => tour.tour_id !== tourId));
          setMessage({ text: 'Tour deleted successfully.', type: 'success' });
        } else {
          setMessage({ text: result, type: 'error' });
        }
      } catch (error) {
        console.error('Error deleting tour:', error);
        setMessage({ text: 'Error deleting tour.', type: 'error' });
      }
    }
  };

//   return (
//     <div style={{ padding: '20px' }}>
//       {/* SVG Symbols for icons */}
//       <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//         <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//               0 0 0-1.08.022L7.477 9.417 5.384 
//               7.323a.75.75 0 0 0-1.06 
//               1.06L6.97 11.03a.75.75 0 0 0 
//               1.079-.02l3.992-4.99a.75.75 0 0 
//               0-.01-1.05z"/>
//         </symbol>
//         <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//               0L.165 13.233c-.457.778.091 
//               1.767.98 1.767h13.713c.889 0 
//               1.438-.99.98-1.767L8.982 
//               1.566zM8 5c.535 0 .954.462.9.995l-.35 
//               3.507a.552.552 0 0 1-1.1 
//               0L7.1 5.995A.905.905 0 0 1 8 
//               5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
//         </symbol>
//       </svg>

//       {/* Floating Alert */}
//       {message.text && (
//         <div
//           style={{
//             position: "fixed",
//             top: "20px",
//             left: "50%",
//             transform: "translateX(-50%)",
//             zIndex: 1050,
//             maxWidth: "600px",
//             width: "calc(100% - 40px)",
//           }}
//         >
//           <div
//             className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-danger'} d-flex align-items-center`}
//             role="alert"
//             style={{
//               borderRadius: "8px",
//               padding: "12px 16px",
//               fontSize: "16px",
//               fontWeight: "500",
//               boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
//               backgroundColor: message.type === 'success' ? '#d1e7dd' : '#f8d7da',
//               color: message.type === 'success' ? '#0f5132' : '#842029',
//               border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}`,
//             }}
//           >
//             <svg
//               className="bi flex-shrink-0 me-2"
//               width="24"
//               height="24"
//               role="img"
//               aria-label="icon"
//               style={{ marginRight: "12px" }}
//             >
//               <use
//                 xlinkHref={
//                   message.type === 'success'
//                     ? "#check-circle-fill"
//                     : "#exclamation-triangle-fill"
//                 }
//               />
//             </svg>
//             <div>{message.text}</div>
//           </div>
//         </div>
//       )}

//       <style>{`
//         table {
//           width: 100%;
//           border-collapse: collapse;
//           background-color: #ffffff;
//           box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
//           border-radius: 8px;
//           overflow: hidden;
//           font-family: 'Segoe UI', sans-serif;
//         }

//         th, td {
//           padding: 14px 20px;
//           text-align: left;
//           border: 1px solid #2565AE;
//         }

//         th {
//           background-color: #2565AE; 
//           color: #fff;
//           font-weight: 600;
//         }
//         td {
//           background-color: #D5F3FE; 
//           font-weight: 600;
//         }

//         .dropdown {
//           position: relative;
//           display: inline-block;
//         }

//         .dropbtn {
//           background-color: transparent;
//           border: none;
//           font-size: 20px;
//           cursor: pointer;
//           color: #333;
//         }

//         .dropdown-content {
//           display: none;
//           position: absolute;
//           top: 0;
//           left: 100%;
//           background-color: white;
//           min-width: 140px;
//           border: 1px solid #ddd;
//           box-shadow: 0 4px 8px rgba(0,0,0,0.1);
//           z-index: 1;
//           border-radius: 6px;
//         }

//         .dropdown-content button {
//           width: 100%;
//           padding: 10px 16px;
//           background: none;
//           border: none;
//           text-align: left;
//           cursor: pointer;
//           font-size: 14px;
//           color: #333;
//         }

//         .dropdown-content button:hover {
//           background-color: #f5f5f5;
//         }

//         .dropdown:hover .dropdown-content {
//           display: block;
//         }

//         h2 {
//           margin-bottom: 10px;
//           font-size: 24px;
//           color: #222;
//         }

//         .add-button {
//           margin-bottom: 20px;
//           padding: 8px 16px;
//           background-color: #2565AE;
//           color: white;
//           border: none;
//           border-radius: 5px;
//           cursor: pointer;
//           font-size: 16px;
//         }

//         .add-button:hover {
//           background-color: #1a4e7a;
//         }
        
//                 .edit-btn {
//           background-color: #ffc107;
//           color: #000;
//         }

//         .edit-btn:hover {
//           background-color: #e0a800;
//         }

//         .delete-btn {
//           background-color: #dc3545;
//           color: white;
//         }

//         .delete-btn:hover {
//           background-color: #b02a37;
//         }

//         td:last-child {
//           position: relative;
//           min-width: 160px;
//         }
//       `}</style>

//       <h2>Manage Tours</h2>

//       <button className="add-button" onClick={() => navigate('/add_tour')}>
//         ➕ Add
//       </button>

//       <table>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Description</th>
//             <th>Price</th>
//             <th>Edited By</th>
//             <th>Options</th>
//           </tr>
//         </thead>
//         <tbody>
//         {tours.length > 0 ? (
//           tours.map(tour => (
//             <tr key={tour.tour_id}>
//               <td>{tour.tour_id}</td>
//               <td>{tour.name}</td>
//               <td>{tour.description}</td>
//               <td>${tour.price}</td>
//               <td>{tour.admin_name || '-'}</td>
//               <td>
//                 <div className="dropdown">
//                   <button className="dropbtn">
//                     <FiMoreVertical />
//                   </button>
//                   <div className="dropdown-content">
//                     <button
//                       onClick={() => {
//                         localStorage.setItem('edit_tour_id', tour.tour_id);
//                         navigate('/edit_tour');
//                       }}
//                     >
//                       ✏️ Edit
//                     </button>
//                     <button onClick={() => handleDelete(tour.tour_id)}>
//                       🗑️ Delete
//                     </button>
//                   </div>
//                 </div>
//               </td>
//             </tr>
//           ))
//         ) : (
//           <tr>
//             <td colSpan="6" style={{ textAlign: 'center', color: '#666' }}>
//               No tours available.
//             </td>
//           </tr>
//         )}
//       </tbody>
//       </table>
//     </div>
//   );
// };

// export default ManageTours;
  return (
    <div style={{ padding: 30 }}>
      <h2>📍 Manage Tours</h2>

      <button
        onClick={() => navigate('/add_tour')}
        style={{
          marginBottom: 20,
          padding: '8px 16px',
          backgroundColor: '#2565AE',
          color: 'white',
          border: 'none',
          borderRadius: 5,
          cursor: 'pointer',
          fontSize: 16,
        }}
      >
        ➕ Add Tour
      </button>

      {message.text && (
        <div
          style={{
            position: 'fixed',
            top: 20,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1050,
            maxWidth: 600,
            width: 'calc(100% - 40px)',
            backgroundColor: message.type === 'success' ? '#d1f7ea' : '#fddede',
            color: message.type === 'success' ? '#0f5132' : '#842029',
            border: message.type === 'success'
              ? '1px solid #badbcc'
              : '1px solid #f5c2c7',
            borderRadius: 4,
            padding: '12px 16px',
            fontSize: 16,
            fontWeight: 500,
            boxShadow: '0 6px 15px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span>{message.text}</span>
        </div>
      )}

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 20 }}>
        <thead>
          <tr style={{ backgroundColor: '#2565AE', color: '#fff' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Description</th>
            <th style={thStyle}>Price</th>
            <th style={thStyle}>Edited By</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tours.length > 0 ? (
            tours.map((tour) => (
              <tr key={tour.tour_id} style={{ backgroundColor: '#f4fbff' }}>
                <td style={tdStyle}>{tour.tour_id}</td>
                <td style={tdStyle}>{tour.name}</td>
                <td style={tdStyle}>{tour.description}</td>
                <td style={tdStyle}>${tour.price}</td>
                <td style={tdStyle}>{tour.admin_name || '-'}</td>
                <td style={{ ...tdStyle }}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <button
                      onClick={() => {
                        localStorage.setItem('edit_tour_id', tour.tour_id);
                        navigate('/edit_tour');
                      }}
                      style={{
                        backgroundColor: '#1E90FF',
                        color: '#000',
                        padding: '6px 12px',
                        border: 'none',
                        borderRadius: 4,
                        cursor: 'pointer',
                        fontWeight: 500,
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(tour.tour_id)}
                      style={{
                        backgroundColor: '#dc3545',
                        color: '#fff',
                        padding: '6px 12px',
                        border: 'none',
                        borderRadius: 4,
                        cursor: 'pointer',
                        fontWeight: 500,
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ ...tdStyle, textAlign: 'center', color: '#666' }}>
                No tours available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// Shared inline styles
const thStyle = {
  padding: 10,
  textAlign: 'left',
  fontWeight: '600',
  minWidth: 100,
};

const tdStyle = {
  padding: 10,
  borderBottom: '1px solid #ddd',
  verticalAlign: 'middle',
};

export default ManageTours;