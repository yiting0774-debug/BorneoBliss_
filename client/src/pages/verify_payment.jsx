import React, { useState, useEffect } from "react";
import axios from "axios";

const VerifyPayment = () => {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Fetch payments when component mounts
  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = () => {
    axios.get("http://localhost:5174/api/payments")
      .then(res => setPayments(res.data))
      .catch(() => setError("Failed to load payments."));
  };

  const updateStatus = (payment_id, newStatus) => {
    axios.post("http://localhost:5174/api/payments/update", {
      payment_id,
      status: newStatus,
    })
    .then((res) => {
      setMessage(res.data.message);
      setError("");
      fetchPayments(); // refresh
    })
    .catch(() => {
      setMessage("");
      setError("Failed to update status.");
    });
  };

  return (
    <div>
      <h2>Verify Payments</h2>
      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1">
        <thead>
          <tr>
            <th>Payment ID</th>
            <th>User</th>
            <th>Booking ID</th>
            <th>Tour</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Transaction Date</th>
            <th>Payment Proof</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {payments.length > 0 ? (
            payments.map((p) => (
              <tr key={p.payment_id}>
                <td>{p.payment_id}</td>
                <td>{p.user_name}</td>
                <td>{p.booking_id}</td>
                <td>{p.tour_name}</td>
                <td>${p.amount}</td>
                <td>{p.status}</td>
                <td>{p.transaction_date}</td>
                <td>
                  {p.payment_proof ? (
                    <a href={p.payment_proof} target="_blank" rel="noopener noreferrer">
                      View Proof
                    </a>
                  ) : (
                    "No proof uploaded"
                  )}
                </td>
                <td>
                  <select
                    value={p.status}
                    onChange={(e) => updateStatus(p.payment_id, e.target.value)}
                  >
                    <option value="paid">Paid</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No payments found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default VerifyPayment;
