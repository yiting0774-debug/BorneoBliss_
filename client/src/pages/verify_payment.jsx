// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5174",
//   withCredentials: true,
// });

// const VerifyPayment = () => {
//   const [payments, setPayments] = useState([]);
//   const [message, setMessage] = useState({ text: "", type: "" });
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const fetchPayments = async () => {
//       setLoading(true);
//       try {
//         const res = await api.get("/verify_payment");
//         setPayments(res.data);
//       } catch (err) {
//         setMessage({ text: "Failed to load payments.", type: "error" });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchPayments();
//   }, []);

//   const updateStatus = async (payment_id, status) => {
//     try {
//       const res = await api.post("/verify_payment", { payment_id, status });

//       if (res.data.message) {
//         setMessage({ text: res.data.message, type: "success" });
//         setPayments((prev) =>
//           prev.map((p) => (p.payment_id === payment_id ? { ...p, status } : p))
//         );
//       } else {
//         setMessage({ text: "Error updating status.", type: "error" });
//       }
//     } catch (err) {
//       setMessage({ text: "Failed to update status.", type: "error" });
//     }
//   };

//   // Auto dismiss alert after 3 seconds
//   useEffect(() => {
//     if (message.text) {
//       const timer = setTimeout(() => {
//         setMessage({ text: "", type: "" });
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);

//   return (
//     <div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif" }}>
//       <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>
//         💳 Verify Payments
//       </h2>

//   {/* Floating Alert */}
//   {message.text && (
//     <div
//       style={{
//         position: "fixed",
//         top: "20px",
//         left: "50%",
//         transform: "translateX(-50%)",
//         zIndex: 1050,
//         maxWidth: "600px",
//         width: "calc(100% - 40px)"
//       }}
//     >
//       <div
//         className={`alert ${
//           message.text.toLowerCase().includes("successfully")
//             ? "alert-success"
//             : "alert-danger"
//         } d-flex align-items-center`}
//         role="alert"
//         style={{
//           borderRadius: "8px",
//           padding: "12px 16px",
//           fontSize: "16px",
//           fontWeight: "500",
//           boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
//           backgroundColor: message.text.toLowerCase().includes("successfully")
//             ? "#d1e7dd"
//             : "#f8d7da",
//           color: message.text.toLowerCase().includes("successfully")
//             ? "#0f5132"
//             : "#842029",
//           border: `1px solid ${
//             message.text.toLowerCase().includes("successfully")
//               ? "#badbcc"
//               : "#f5c2c7"
//           }`,
//         }}
//       >
//         <svg
//           className="bi flex-shrink-0 me-2"
//           width="24"
//           height="24"
//           role="img"
//           aria-label="icon"
//           style={{ marginRight: "12px" }}
//         >
//           <use
//             xlinkHref={
//               message.text.toLowerCase().includes("successfully")
//                 ? "#check-circle-fill"
//                 : "#exclamation-triangle-fill"
//             }
//           />
//         </svg>
//         <div>{message.text}</div>
//       </div>
//     </div>
//   )}

//   {/* SVG Icon Definitions */}
//   <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//     <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//       <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//         0 0 0-1.08.022L7.477 9.417 5.384 
//         7.323a.75.75 0 0 0-1.06 
//         1.06L6.97 11.03a.75.75 0 0 0 
//         1.079-.02l3.992-4.99a.75.75 0 0 
//         0-.01-1.05z" />
//     </symbol>
//     <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//       <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//         0L.165 13.233c-.457.778.091 
//         1.767.98 1.767h13.713c.889 0 
//         1.438-.99.98-1.767L8.982 
//         1.566zM8 5c.535 0 .954.462.9.995l-.35 
//         3.507a.552.552 0 0 1-1.1 
//         0L7.1 5.995A.905.905 0 0 1 8 
//         5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
//     </symbol>
//   </svg>

//       {loading ? (
//         <p>Loading payments...</p>
//       ) : payments.length === 0 ? (
//         <p>No payments found.</p>
//       ) : (
//         <div style={{ overflowX: "auto" }}>
//           <table
//             style={{
//               width: "100%",
//               borderCollapse: "collapse",
//               background: "#fff",
//               borderRadius: "8px",
//               overflow: "hidden",
//               boxShadow: "0 4px 10px rgba(0, 0, 0, 0.06)",
//               fontSize: "15px",
//             }}
//           >
//             <thead style={{ backgroundColor: "#2565AE", color: "#fff" }}>
//               <tr>
//                 <th style={thStyle}>Payment ID</th>
//                 <th style={thStyle}>User</th>
//                 <th style={thStyle}>Booking ID</th>
//                 <th style={thStyle}>Tour</th>
//                 <th style={thStyle}>Amount</th>
//                 <th style={thStyle}>Status</th>
//                 <th style={thStyle}>Transaction Date</th>
//                 <th style={thStyle}>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {payments.map((p) => (
//                 <tr key={p.payment_id} style={{ backgroundColor: "#f4fbff" }}>
//                   <td style={tdStyle}>{p.payment_id}</td>
//                   <td style={tdStyle}>{p.user_name || "-"}</td>
//                   <td style={tdStyle}>{p.booking_id || "-"}</td>
//                   <td style={tdStyle}>{p.tour_name || "-"}</td>
//                   <td style={tdStyle}>
//                     RM {p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}
//                   </td>
//                   <td style={{ ...tdStyle, fontWeight: "bold" }}>
//                     {p.status}
//                   </td>
//                   <td style={tdStyle}>
//                     {p.transaction_date
//                       ? new Date(p.transaction_date).toLocaleString()
//                       : "-"}
//                   </td>
//                   <td style={tdStyle}>
//                     <select
//                       value={p.status}
//                       onChange={(e) =>
//                         updateStatus(p.payment_id, e.target.value)
//                       }
//                       style={{
//                         padding: "6px 10px",
//                         borderRadius: "6px",
//                         fontWeight: "500",
//                         border: "1px solid #ccc",
//                         backgroundColor: "#fff",
//                         cursor: "pointer",
//                       }}
//                     >
//                       <option value="paid">Paid</option>
//                       <option value="pending">Pending</option>
//                       <option value="failed">Failed</option>
//                     </select>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// const thStyle = {
//   padding: "14px 16px",
//   textAlign: "left",
//   fontWeight: 600,
// };

// const tdStyle = {
//   padding: "14px 16px",
//   borderBottom: "1px solid #ddd",
// };

// export default VerifyPayment;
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

  // Auto dismiss message
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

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
                <th style={thStyle}>Payment ID</th>
                <th style={thStyle}>User</th>
                <th style={thStyle}>Booking ID</th>
                <th style={thStyle}>Tour</th>
                <th style={thStyle}>Amount</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Transaction Date</th>
                <th style={thStyle}>Managed By</th>
                <th style={thStyle}>Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.payment_id} style={{ backgroundColor: "#f4fbff" }}>
                  <td style={tdStyle}>{p.payment_id}</td>
                  <td style={tdStyle}>{p.user_name || "-"}</td>
                  <td style={tdStyle}>{p.booking_id || "-"}</td>
                  <td style={tdStyle}>{p.tour_name || "-"}</td>
                  <td style={tdStyle}>
                    RM {p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}
                  </td>
                  <td
                    style={{
                      ...tdStyle,
                      ...getStatusStyle(p.status),
                      fontWeight: "bold",
                      borderRadius: "6px",
                    }}
                  >
                    {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                  </td>
                <td style={tdStyle}>{new Date(p.transaction_date).toISOString().split("T").join("  ").replace(".000Z", "")}</td>
                <td style={tdStyle}>{p.admin_name ? p.admin_name : '-'}</td>
                  <td style={tdStyle}>
                    <select
                      value={p.status}
                      onChange={(e) =>
                        updateStatus(p.payment_id, e.target.value)
                      }
                      style={{
                        padding: "6px 10px",
                        borderRadius: "6px",
                        fontWeight: "500",
                        border: "1px solid #ccc",
                        backgroundColor: "#fff",
                        cursor: "pointer",
                      }}
                    >
                      <option value="paid">Paid</option>
                      <option value="pending">Pending</option>
                      <option value="failed">Failed</option>
                    </select>
                      <button
                        onClick={() => handleDelete(p.payment_id)}
                        style={{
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
