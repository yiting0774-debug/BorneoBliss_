import React, { useState, useEffect } from "react";
import axios from "axios";

// Create axios instance with your backend URL
const api = axios.create({
  baseURL: "http://localhost:5174",
});

const VerifyPayment = () => {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/verify_payment");
        setPayments(res.data);
      } catch (err) {
        console.error("Error fetching payments:", err.response || err);
        setError("Failed to load payments.");
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  const updateStatus = async (payment_id, status) => {
    setMessage("");
    setError("");
    try {
      const res = await api.post("/verify_payment", {
        payment_id,
        status,
      });

      if (res.data.message) {
        setMessage(res.data.message);

        // Update payment status locally to avoid refetch
        setPayments((prevPayments) =>
          prevPayments.map((payment) =>
            payment.payment_id === payment_id ? { ...payment, status } : payment
          )
        );
      } else {
        setError("Error updating status.");
      }
    } catch (err) {
      console.error("Error updating status:", err.response || err);
      setError("Failed to update status.");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Verify Payments</h2>

      {loading && <p>Loading payments...</p>}

      {message && <p style={{ color: "green" }}>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && payments.length === 0 && <p>No payments found.</p>}

      {!loading && payments.length > 0 && (
        <table
          border="1"
          cellPadding="5"
          cellSpacing="0"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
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
            {payments.map((p) => (
              <tr key={p.payment_id}>
                <td>{p.payment_id}</td>
                <td>{p.user_name || "-"}</td>
                <td>{p.booking_id || "-"}</td>
                <td>{p.tour_name || "-"}</td>
                <td>${typeof p.amount === "number" ? p.amount.toFixed(2) : "0.00"}</td>
                <td>{p.status || "-"}</td>
                <td>
                  {p.transaction_date
                    ? new Date(p.transaction_date).toLocaleString()
                    : "-"}
                </td>
                <td>
                  {p.payment_proof ? (
                    <a
                      href={p.payment_proof}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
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
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default VerifyPayment;
