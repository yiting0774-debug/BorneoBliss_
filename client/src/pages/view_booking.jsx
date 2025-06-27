// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5174",
//   withCredentials: true, // ✅ Ensure cookies/sessions are sent
// });

// const ViewBookings = () => {
//   const [bookings, setBookings] = useState([]);
//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchBookings();
//   }, []);

//   const fetchBookings = async () => {
//     try {
//       const res = await api.get("/view_booking");
//       setBookings(res.data);
//       setError("");
//     } catch (err) {
//       console.error("Fetch error:", err);
//       setError("Failed to load bookings.");
//     }
//   };

//   const handleStatusChange = async (booking_id, new_status) => {
//     try {
//       const res = await api.post("/api/bookings/update", {
//         booking_id,
//         new_status,
//       });

//       setMessage(res.data.message);
//       setError("");
//       fetchBookings();
//     } catch (err) {
//       console.error("Update error:", err);
//       setMessage("");
//       setError("Failed to update booking status.");
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>View & Manage Bookings</h2>
//       {error && <p style={{ color: "red" }}>{error}</p>}
//       {message && <p style={{ color: "green" }}>{message}</p>}

//       <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
//         <thead>
//           <tr>
//             <th>Booking ID</th>
//             <th>User</th>
//             <th>Tour</th>
//             <th>Booking Date</th>
//             <th>Status</th>
//             <th>Update Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {bookings.map((row) => (
//             <tr key={row.booking_id}>
//               <td>{row.booking_id}</td>
//               <td>{row.user_name}</td>
//               <td>{row.tour_name}</td>
//               <td>{new Date(row.booking_date).toLocaleString()}</td>
//               <td>{row.status.charAt(0).toUpperCase() + row.status.slice(1)}</td>
//               <td>
//                 <select
//                   value={row.status}
//                   onChange={(e) => handleStatusChange(row.booking_id, e.target.value)}
//                 >
//                   <option value="pending">Pending</option>
//                   <option value="confirmed">Confirmed</option>
//                   <option value="completed">Completed</option>
//                   <option value="cancelled">Cancelled</option>
//                 </select>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default ViewBookings;
import React, { useState, useEffect } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const ViewBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/view_booking");
      setBookings(res.data);
    } catch (err) {
      setMessage({ text: "Failed to load bookings.", type: "error" });
    }
  };

  const handleStatusChange = async (booking_id, new_status) => {
    try {
      const res = await api.post("/api/bookings/update", {
        booking_id,
        new_status,
      });

      setMessage({ text: "Booking updated successfully", type: "success" });

      // ⏳ Delay fetching to allow message to display
      setTimeout(() => {
        fetchBookings();
      }, 500);

    } catch (err) {
      setMessage({ text: "Failed to update booking status.", type: "error" });
    }
  };

  const handleDeleteBooking = async (bookingId) => {
  if (!window.confirm("Are you sure you want to delete this booking?")) return;

  try {
     const res = await api.post("/view_booking/delete", { booking_id: bookingId });

    if (res.data.success) {
      setBookings((prev) => prev.filter((b) => b.booking_id !== bookingId));
      setMessage({ text: res.data.message, type: "success" });
    } else {
      setMessage({ text: res.data.message || "Error deleting booking.", type: "error" });
    }
  } catch (err) {
    console.error("Error deleting booking:", err);
    setMessage({ text: "Failed to delete booking.", type: "error" });
  }
};


  // Auto-hide alert after 3 seconds
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'confirmed': return { background: "#d1e7dd", color: "#0f5132" };
      case 'completed': return { background: "#cfe2ff", color: "#084298" };
      case 'cancelled': return { background: "#f8d7da", color: "#842029" };
      default: return { background: "#fff3cd", color: "#664d03" };
    }
  };

  return (
<div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif" }}>
  <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>
    🧾 View & Manage Bookings
  </h2>

  {/* Floating Alert */}
  {message.text && (
    <div
      style={{
        position: "fixed",
        top: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1050,
        maxWidth: "600px",
        width: "calc(100% - 40px)"
      }}
    >
      <div
        className={`alert ${
          message.text.toLowerCase().includes("successfully")
            ? "alert-success"
            : "alert-danger"
        } d-flex align-items-center`}
        role="alert"
        style={{
          borderRadius: "8px",
          padding: "12px 16px",
          fontSize: "16px",
          fontWeight: "500",
          boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
          backgroundColor: message.text.toLowerCase().includes("successfully")
            ? "#d1e7dd"
            : "#f8d7da",
          color: message.text.toLowerCase().includes("successfully")
            ? "#0f5132"
            : "#842029",
          border: `1px solid ${
            message.text.toLowerCase().includes("successfully")
              ? "#badbcc"
              : "#f5c2c7"
          }`,
        }}
      >
        <svg
          className="bi flex-shrink-0 me-2"
          width="24"
          height="24"
          role="img"
          aria-label="icon"
          style={{ marginRight: "12px" }}
        >
          <use
            xlinkHref={
              message.text.toLowerCase().includes("successfully")
                ? "#check-circle-fill"
                : "#exclamation-triangle-fill"
            }
          />
        </svg>
        <div>{message.text}</div>
      </div>
    </div>
  )}

  {/* SVG Icon Definitions */}
  <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
    <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
        0 0 0-1.08.022L7.477 9.417 5.384 
        7.323a.75.75 0 0 0-1.06 
        1.06L6.97 11.03a.75.75 0 0 0 
        1.079-.02l3.992-4.99a.75.75 0 0 
        0-.01-1.05z" />
    </symbol>
    <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
      <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
        0L.165 13.233c-.457.778.091 
        1.767.98 1.767h13.713c.889 0 
        1.438-.99.98-1.767L8.982 
        1.566zM8 5c.535 0 .954.462.9.995l-.35 
        3.507a.552.552 0 0 1-1.1 
        0L7.1 5.995A.905.905 0 0 1 8 
        5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
    </symbol>
  </svg>

      {/* Bookings Table */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "#fff",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
            fontSize: "15px",
          }}
        >
          <thead style={{ backgroundColor: "#2565AE", color: "#fff" }}>
            <tr>
              <th style={thStyle}>Booking ID</th>
              <th style={thStyle}>User</th>
              <th style={thStyle}>Tour</th>
              <th style={thStyle}>Date</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Managed By</th>
              <th style={thStyle}>Change Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? (
              bookings.map((b) => (
              <tr key={b.booking_id} style={{ backgroundColor: "#f4fbff" }}>
                <td style={tdStyle}>{b.booking_id}</td>
                <td style={tdStyle}>{b.user_name}</td>
                <td style={tdStyle}>{b.tour_name}</td>
                <td style={tdStyle}>{new Date(b.booking_date).toLocaleDateString()}</td>
                <td style={{ ...tdStyle, ...getStatusStyle(b.status), fontWeight: "bold", borderRadius: "6px" }}>
                  {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                </td>
                <td style={tdStyle}>{b.admin_name ? b.admin_name : '-'}</td> {/* ✅ NEW COLUMN */}
                <td style={tdStyle}>
                  <select
                    value={b.status}
                    onChange={(e) => handleStatusChange(b.booking_id, e.target.value)}
                    style={{
                      padding: "6px 10px",
                      borderRadius: "6px",
                      fontWeight: "500",
                      border: "1px solid #ccc",
                      backgroundColor: "#fff",
                      cursor: "pointer",
                    }}
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <button
                      onClick={() => handleDeleteBooking(b.booking_id)}                        style={{
                          padding: "6px 12px",
                          marginLeft: "8px",
                          backgroundColor: "#dc3545",
                          color: "#fff",
                          border: "none",
                          borderRadius: "6px",
                          fontWeight: "500",
                          cursor: "pointer",
                          transition: "background-color 0.2s ease"
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#bb2d3b"}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#dc3545"}
                      >
                        Delete
                    </button>
                </td>
              </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", padding: "16px", color: "#666" }}>
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

<style>{`
  @keyframes fadein {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .alert.d-flex.align-items-center {
    display: flex;
    flex-direction: row; /* Ensure row direction */
    align-items: center;
  }

  .alert .bi {
    margin-right: 12px;
    flex-shrink: 0;
  }

  .alert div {
    flex: 1;
  }
`}</style>

    </div>
  );
};

const thStyle = {
  padding: "14px 16px",
  textAlign: "left",
  fontWeight: 600,
};

const tdStyle = {
  padding: "14px 16px",
  borderBottom: "1px solid #ddd",
};

export default ViewBookings;
