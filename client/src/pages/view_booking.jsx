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
            className={`alert ${message.type === "success" ? "alert-success" : "alert-danger"} d-flex align-items-center`}
            role="alert"
            style={{
              borderRadius: "8px",
              padding: "12px 16px",
              fontSize: "16px",
              fontWeight: "500",
              boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
              backgroundColor: message.type === "success" ? "#d1e7dd" : "#f8d7da",
              color: message.type === "success" ? "#0f5132" : "#842029",
              border: `1px solid ${message.type === "success" ? "#badbcc" : "#f5c2c7"}`,
            }}
          >
            <div>{message.text}</div>
          </div>
        </div>
      )}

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
              <th style={thStyle}>Date</th>
              <th style={thStyle}>User</th>
              <th style={thStyle}>Tour</th>
              <th style={thStyle}>Check-In Date</th>
              <th style={thStyle}>Check-Out Date</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Managed By</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? (
              bookings.map((b) => (
                <tr key={b.booking_id} style={{ backgroundColor: "#f4fbff" }}>
                  <td style={tdStyle}>{b.booking_id}</td>
                  <td style={tdStyle}>{new Date(b.booking_date).toLocaleDateString()}</td>
                  <td style={tdStyle}>{b.user_name}</td>
                  <td style={tdStyle}>{b.tour_name}</td>
                  <td style={tdStyle}>{b.check_in_date ? new Date(b.check_in_date).toLocaleDateString() : "-"}</td>
                  <td style={tdStyle}>{b.check_out_date ? new Date(b.check_out_date).toLocaleDateString() : "-"}</td>
                  <td style={{ ...tdStyle, ...getStatusStyle(b.status), fontWeight: "bold", borderRadius: "6px" }}>
                    {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                  </td>
                  <td style={tdStyle}>{b.admin_name || "-"}</td>
                  <td style={tdStyle}>
                    {["completed", "cancelled"].includes(b.status) ? (
                      <span style={{ fontWeight: "bold", color: b.status === "completed" ? "#198754" : "#842029" }}>
                        {b.status === "completed" ? "Successful" : "Cancelled"}
                      </span>
                    ) : (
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
                          marginBottom: "8px",
                        }}
                      >
                        <option value="pending" disabled>Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="completed">Completed</option>
                      </select>
                    )}
                    {!["completed", "cancelled"].includes(b.status) && (
                      <button
                        onClick={() => handleDeleteBooking(b.booking_id)}
                        style={{
                          padding: "6px 12px",
                          marginTop: "4px",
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
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={{ textAlign: "center", padding: "16px", color: "#666" }}>
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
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
