import React, { useState, useEffect } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true, // ✅ Ensure cookies/sessions are sent
});

const ViewBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/view_booking");
      setBookings(res.data);
      setError("");
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to load bookings.");
    }
  };

  const handleStatusChange = async (booking_id, new_status) => {
    try {
      const res = await api.post("/api/bookings/update", {
        booking_id,
        new_status,
      });

      setMessage(res.data.message);
      setError("");
      fetchBookings();
    } catch (err) {
      console.error("Update error:", err);
      setMessage("");
      setError("Failed to update booking status.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>View & Manage Bookings</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>User</th>
            <th>Tour</th>
            <th>Booking Date</th>
            <th>Status</th>
            <th>Update Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((row) => (
            <tr key={row.booking_id}>
              <td>{row.booking_id}</td>
              <td>{row.user_name}</td>
              <td>{row.tour_name}</td>
              <td>{new Date(row.booking_date).toLocaleString()}</td>
              <td>{row.status.charAt(0).toUpperCase() + row.status.slice(1)}</td>
              <td>
                <select
                  value={row.status}
                  onChange={(e) => handleStatusChange(row.booking_id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ViewBookings;
