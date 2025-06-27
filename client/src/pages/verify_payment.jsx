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

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      try {
        const res = await api.get("/verify_payment");
        setPayments(res.data);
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
        setPayments((prev) =>
          prev.map((p) => (p.payment_id === payment_id ? { ...p, status } : p))
        );
      } else {
        setMessage({ text: "Error updating status.", type: "error" });
      }
    } catch {
      setMessage({ text: "Failed to update status.", type: "error" });
    }

  };
    const handleDelete = async (paymentId) => {
      if (!window.confirm("Are you sure you want to delete this payment?")) return;

      try {
        const res = await api.post("/verify_payment/delete", { payment_id: paymentId });

        if (res.data.success) {
          setPayments((prev) => prev.filter((p) => p.payment_id !== paymentId));
          setMessage({ text: res.data.message, type: "success" });
        } else {
          setMessage({ text: "Error deleting payment.", type: "error" });
        }
      } catch (err) {
        console.error("Error deleting payment:", err);
        setMessage({ text: "Failed to delete payment.", type: "error" });
      }
    };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(); // Shows only the date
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

  // Auto dismiss message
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
              backgroundColor:
                message.type === "success" ? "#d1e7dd" : "#f8d7da",
              color: message.type === "success" ? "#0f5132" : "#842029",
              border: `1px solid ${
                message.type === "success" ? "#badbcc" : "#f5c2c7"
              }`,
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <svg
              width="24"
              height="24"
              role="img"
              aria-label="icon"
              style={{ flexShrink: 0 }}
            >
              <use
                xlinkHref={
                  message.type === "success"
                    ? "#check-circle-fill"
                    : "#exclamation-triangle-fill"
                }
              />
            </svg>
            <span>{message.text}</span>
          </div>
        </div>
      )}

      {/* SVG icons */}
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

      {loading ? (
        <p>Loading payments...</p>
      ) : payments.length === 0 ? (
        <p>No payments found.</p>
      ) : (
      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              {[
                '#','Payment ID', 'User', 'Booking ID', 'Amount', 'Status',
                'Transaction Date', 'Payment Proof', 'Managed By', 'Action'
              ].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">{col}</th>
              ))}
            </tr>
          </thead>
        <tbody>
        {payments.map((p, index) => (
          <tr key={p.payment_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
            <td className="px-4 py-3">{index + 1}</td>
            <td className="px-4 py-3">{p.payment_id}</td>
            <td className="px-4 py-3">{p.user_name || "-"}</td>
            <td className="px-4 py-3">{p.booking_id || "-"}</td>
            <td className="px-4 py-3">
              RM {p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}
            </td>
            <td
              className={`px-4 py-3 font-bold rounded-md ${
                p.status === "paid"
                  ? "text-green-700"
                  : p.status === "failed"
                  ? "text-red-700"
                  : "text-gray-700"
              }`}
            >
              {p.status === "paid"
                ? "Successful"
                : p.status === "failed"
                ? "Failed"
                : "Pending"}
            </td>
            <td className="px-4 py-3">{formatDate(p.transaction_date)}</td>
            <td className="px-4 py-3">{p.booking_id || "-"}</td>
            <td className="px-4 py-3">{p.admin_name || "-"}</td>

            {/* CONDITIONAL ACTIONS */}
            <td className="px-4 py-3">
              {p.status === "pending" ? (
                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    value={p.status}
                    onChange={(e) => updateStatus(p.payment_id, e.target.value)}
                    className="px-3 py-1 border border-gray-300 rounded-md font-medium bg-white cursor-pointer"
                  >
                    <option value="pending" disabled>
                      Pending
                    </option>
                    <option value="paid">Paid</option>
                    <option value="failed">Failed</option>
                  </select>
                  <button
                    onClick={() => handleDelete(p.payment_id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md font-medium transition"
                  >
                    Delete
                  </button>
                </div>
              ) : (
                <span
                  className={`font-bold ${
                    p.status === "paid" ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {p.status === "paid" ? "Successful" : "Failed"}
                </span>
              )}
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
  padding: "14px 16px",
  borderBottom: "1px solid #ddd",
};

export default VerifyPayment;
