import React, { useEffect, useState } from "react";
import axios from "axios";

const ViewBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = () => {
    axios.get("http://localhost:5174/api/view_booking")
      .then(res => setBookings(res.data))
      .catch(() => setError("Failed to load bookings."));
  };

  const handleStatusChange = (booking_id, new_status) => {
    axios.post("http://localhost:5174/api/bookings/update", {
      booking_id,
      new_status
    })
    .then(res => {
      setMessage(res.data.message);
      setError("");
      fetchBookings();
    })
    .catch(() => {
      setMessage("");
      setError("Failed to update booking status.");
    });
  };

  return (
    <div>
      <h2>View & Manage Bookings</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}

      <table border="1" cellPadding="8">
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
              <td>{row.booking_date}</td>
              <td>{row.status.charAt(0).toUpperCase() + row.status.slice(1)}</td>
              <td>
                <select
                  value={row.status}
                  onChange={(e) =>
                    handleStatusChange(row.booking_id, e.target.value)
                  }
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
