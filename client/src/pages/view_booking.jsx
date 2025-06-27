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
      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              {[
                '#','Booking ID', 'Date', 'User', 'Tour', 'Check-In Date',
                'Check-Out Date', 'Status', 'Managed By', 'Actions'
              ].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? (
              bookings.map((b,index) => (
                <tr key={b.booking_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{b.booking_id}</td>
                  <td className="px-4 py-3">{new Date(b.booking_date).toLocaleDateString()}</td>
                  <td className="px-4 py-3">{b.user_name}</td>
                  <td className="px-4 py-3">{b.tour_name}</td>
                  <td className="px-4 py-3">{b.check_in_date ? new Date(b.check_in_date).toLocaleDateString() : "-"}</td>
                  <td className="px-4 py-3">{b.check_out_date ? new Date(b.check_out_date).toLocaleDateString() : "-"}</td>
                  <td className={`px-4 py-3 font-bold rounded-md ${b.status === "completed"
                    ? "text-green-700"
                    : b.status === "cancelled"
                    ? "text-red-700"
                    : "text-gray-700"
                  }`}>
                    {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                  </td>
                  <td className="px-4 py-3">{b.admin_name || "-"}</td>
                  <td className="px-4 py-3">
                    {["completed", "cancelled"].includes(b.status) ? (
                      <span className={`font-bold ${b.status === "completed" ? "text-green-700" : "text-red-700"}`}>
                        {b.status === "completed" ? "Successful" : "Cancelled"}
                      </span>
                    ) : (
                      <>
                        <select
                          value={b.status}
                          onChange={(e) => handleStatusChange(b.booking_id, e.target.value)}
                          className="mb-2 px-3 py-1 border border-gray-300 rounded-md font-medium bg-white cursor-pointer"
                        >
                          <option value="pending" disabled>Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                          <option value="completed">Completed</option>
                        </select>
                        <br />
                        <button
                          onClick={() => handleDeleteBooking(b.booking_id)}
                          className="mt-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md font-medium transition"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" className="text-center px-4 py-5 text-gray-500">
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
