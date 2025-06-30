import React, { useState, useEffect } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const VerifyPayment = () => {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case "paid":
        return { background: "#d1e7dd", color: "#0f5132" };
      case "failed":
        return { background: "#f8d7da", color: "#842029" };
      case "pending":
      default:
        return { background: "#fff3cd", color: "#664d03" };
    }
  };

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      try {
        const res = await api.get("/verify_payment");
        const overridden = res.data.map(p => ({ ...p, status: 'pending' }));
        setPayments(overridden);
      } catch {
        setMessage({ text: "Failed to load payments.", type: "error" });
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  const updateStatus = async (payment_id, status) => {
    try {
      const res = await api.post("/verify_payment", { payment_id, status });
      if (res.data.message) {
        setMessage({ text: res.data.message, type: "success" });
        setPayments(prev =>
          prev.map(p => p.payment_id === payment_id ? { ...p, status } : p)
        );
      } else {
        setMessage({ text: "Error updating status.", type: "error" });
      }
    } catch (err) {
      console.error("Update error:", err.response?.data || err.message);
      setMessage({
        text: err.response?.data?.message || "Failed to update status.",
        type: "error"
      });
    }
  };

  const handleDelete = async (paymentId) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) return;

    try {
      const res = await api.post("/verify_payment/delete", { payment_id: paymentId });
      if (res.data.success) {
        setPayments(prev => prev.filter(p => p.payment_id !== paymentId));
        setMessage({ text: res.data.message, type: "success" });
      } else {
        setMessage({ text: "Error deleting payment.", type: "error" });
      }
    } catch (err) {
      console.error("Error deleting payment:", err);
      setMessage({ text: "Failed to delete payment.", type: "error" });
    }
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif" }}>
      <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>
        💳 Verify Payments
      </h2>

      {/* Toast Message */}
      {message.text && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1050,
            maxWidth: "600px",
            width: "calc(100% - 40px)",
          }}
        >
          <div
            style={{
              borderRadius: "8px",
              padding: "12px 16px",
              fontSize: "16px",
              fontWeight: "500",
              boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
              backgroundColor: message.type === "success" ? "#d1e7dd" : "#f8d7da",
              color: message.type === "success" ? "#0f5132" : "#842029",
              border: `1px solid ${message.type === "success" ? "#badbcc" : "#f5c2c7"}`,
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span>{message.text}</span>
          </div>
        </div>
      )}

      {loading ? (
        <p>Loading payments...</p>
      ) : payments.length === 0 ? (
        <p>No payments found.</p>
      ) : (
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
                <th style={thStyle}>#</th>
                <th style={thStyle}>Payment ID</th>
                <th style={thStyle}>User</th>
                <th style={thStyle}>Booking ID</th>
                <th style={thStyle}>Type</th>
                <th style={thStyle}>Amount</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Transaction Date</th>
                <th style={thStyle}>Proof</th>
                <th style={thStyle}>Admin</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p, index) => (
                <tr key={p.payment_id} style={{ backgroundColor: "#f4fbff" }}>
                  <td style={tdStyle}>{index + 1}</td>
                  <td style={tdStyle}>{p.payment_id}</td>
                  <td style={tdStyle}>{p.user_name || "-"}</td>
                  <td style={tdStyle}>{p.booking_id || "-"}</td>
                  <td style={tdStyle}>{p.bookable_type === "tour" ? "Tour" : "Package"}</td>
                  <td style={tdStyle}>RM {p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}</td>
                  <td style={{ ...tdStyle, ...getStatusStyle(p.status), fontWeight: "bold", borderRadius: "6px" }}>
                    {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                  </td>
                  <td style={tdStyle}>{formatDate(p.transaction_date)}</td>
                  <td style={tdStyle}>
                    {p.payment_proof ? (
                      <a
                        href={`http://localhost:5173/uploads/${p.payment_proof}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "#0d6efd", textDecoration: "underline" }}
                      >
                        {p.payment_proof}
                      </a>
                    ) : (
                      "-"
                    )}
                  </td>
                  <td style={tdStyle}>{p.admin_name || "-"}</td>
                  <td style={tdStyle}>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      {p.status === "pending" ? (
                        <select
                          value={p.status}
                          onChange={(e) => updateStatus(p.payment_id, e.target.value)}
                          style={{
                            padding: "6px",
                            borderRadius: "4px",
                            fontWeight: "500",
                            fontSize: "14px",
                            backgroundColor: "#fff",
                            border: "1px solid #ccc",
                          }}
                        >
                          <option value="pending" disabled>Pending</option>
                          <option value="paid">Paid</option>
                          <option value="failed">Failed</option>
                        </select>
                      ) : (
                        <span style={{ fontWeight: "bold", color: "#28a745" }}>Verified</span>
                      )}

                      <button
                        onClick={() => handleDelete(p.payment_id)}
                        style={{
                          backgroundColor: "#dc3545",
                          color: "white",
                          border: "none",
                          padding: "6px 12px",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const thStyle = {
  padding: "14px 16px",
  textAlign: "left",
  fontWeight: 600,
};

const tdStyle = {
  padding: "12px 16px",
  borderBottom: "1px solid #ddd",
};

export default VerifyPayment;