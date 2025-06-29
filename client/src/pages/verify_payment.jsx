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
//       } catch {
//         setMessage({ text: "Failed to load payments.", type: "error" });
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchPayments();
//   }, []);

//   const updateStatus = async (payment_id, status) => {
//   try {
//     const res = await api.post("/verify_payment", { payment_id, status });
//     console.log("Update response:", res.data); // Log response

//     if (res.data.message) {
//       setMessage({ text: res.data.message, type: "success" });
//       setPayments(prev => prev.map(p => 
//         p.payment_id === payment_id ? { ...p, status } : p
//       ));
//     } else {
//       console.error("Unexpected response format:", res.data);
//       setMessage({ text: "Error updating status.", type: "error" });
//     }
//   } catch (err) {
//     console.error("Update error:", err.response?.data || err.message);
//     setMessage({ 
//       text: err.response?.data?.message || "Failed to update status.", 
//       type: "error" 
//     });
//   }
// };
//     const handleDelete = async (paymentId) => {
//       if (!window.confirm("Are you sure you want to delete this payment?")) return;

//       try {
//         const res = await api.post("/verify_payment/delete", { payment_id: paymentId });

//         if (res.data.success) {
//           setPayments((prev) => prev.filter((p) => p.payment_id !== paymentId));
//           setMessage({ text: res.data.message, type: "success" });
//         } else {
//           setMessage({ text: "Error deleting payment.", type: "error" });
//         }
//       } catch (err) {
//         console.error("Error deleting payment:", err);
//         setMessage({ text: "Failed to delete payment.", type: "error" });
//       }
//     };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString(); // Shows only the date
//   };

//     const getStatusStyle = (status) => {
//     switch (status.toLowerCase()) {
//       case "paid":
//         return { background: "#d1e7dd", color: "#0f5132" };
//       case "failed":
//         return { background: "#f8d7da", color: "#842029" };
//       case "pending":
//       default:
//         return { background: "#fff3cd", color: "#664d03" };
//     }
//   };

//   // Auto dismiss message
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

//       {/* Toast Message */}
//       {message.text && (
//         <div
//           style={{
//             position: "fixed",
//             top: "20px",
//             left: "50%",
//             transform: "translateX(-50%)",
//             zIndex: 1050,
//             maxWidth: "600px",
//             width: "calc(100% - 40px)",
//           }}
//         >
//           <div
//             style={{
//               borderRadius: "8px",
//               padding: "12px 16px",
//               fontSize: "16px",
//               fontWeight: "500",
//               boxShadow: "0 6px 15px rgba(0, 0, 0, 0.1)",
//               backgroundColor:
//                 message.type === "success" ? "#d1e7dd" : "#f8d7da",
//               color: message.type === "success" ? "#0f5132" : "#842029",
//               border: `1px solid ${
//                 message.type === "success" ? "#badbcc" : "#f5c2c7"
//               }`,
//               display: "flex",
//               alignItems: "center",
//               gap: "12px",
//             }}
//           >
//             <svg
//               width="24"
//               height="24"
//               role="img"
//               aria-label="icon"
//               style={{ flexShrink: 0 }}
//             >
//               <use
//                 xlinkHref={
//                   message.type === "success"
//                     ? "#check-circle-fill"
//                     : "#exclamation-triangle-fill"
//                 }
//               />
//             </svg>
//             <span>{message.text}</span>
//           </div>
//         </div>
//       )}

//       {/* SVG icons */}
//       <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//         <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//               0 0 0-1.08.022L7.477 9.417 5.384 
//               7.323a.75.75 0 0 0-1.06 
//               1.06L6.97 11.03a.75.75 0 0 0 
//               1.079-.02l3.992-4.99a.75.75 0 0 
//               0-.01-1.05z" />
//         </symbol>
//         <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//               0L.165 13.233c-.457.778.091 
//               1.767.98 1.767h13.713c.889 0 
//               1.438-.99.98-1.767L8.982 
//               1.566zM8 5c.535 0 .954.462.9.995l-.35 
//               3.507a.552.552 0 0 1-1.1 
//               0L7.1 5.995A.905.905 0 0 1 8 
//               5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
//         </symbol>
//       </svg>

//       {loading ? (
//         <p>Loading payments...</p> 
//       ) : payments.length === 0 ? (
//         <p>No payments found.</p>
//       ) : (
//       <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
//         <table className="w-full text-sm text-left">
//           <thead className="bg-blue-800 text-white">
//             <tr>
//               {[
//                 '#','Payment ID', 'User', 'Booking ID', 'Bookable Type', 'Amount', 'Status',
//                 'Transaction Date', 'Payment Proof', 'Managed By', 'Action'
//               ].map((col) => (
//                 <th key={col} className="px-4 py-3 font-medium">{col}</th>
//               ))}
//             </tr>
//           </thead>
//         <tbody>
//         {payments.map((p, index) => (
//           <tr key={p.payment_id} className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition">
//             <td className="px-4 py-3">{index + 1}</td>
//             <td className="px-4 py-3">{p.payment_id}</td>
//             <td className="px-4 py-3">{p.user_name || "-"}</td>
//             <td className="px-4 py-3">{p.booking_id || "-"}</td>
//             <td className="px-4 py-3">{p.bookable_type === 'tour' ? 'Tour' : 'Package'}</td>
//             <td className="px-4 py-3">RM {p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}</td>
//             <td
//               className={`px-4 py-3 font-bold rounded-md ${
//                 p.status === "paid"
//                   ? "text-green-700"
//                   : p.status === "failed"
//                   ? "text-red-700"
//                   : "text-gray-700"
//               }`}
//             >
//               {p.status === "paid"
//                 ? "Paid"
//                 : p.status === "failed"
//                 ? "Failed"
//                 : "Pending"}
//             </td>
//             <td className="px-4 py-3">{formatDate(p.transaction_date)}</td>
//             <td className="px-4 py-3">{p.payment_proof || "-"}</td>
//             <td className="px-4 py-3">{p.admin_name || "-"}</td>

//             {/* CONDITIONAL ACTIONS */}
//             <td className="px-4 py-3">
//               {/* <div className="flex items-center gap-2 flex-wrap"> */}
//               <div className="flex items-center justify-between gap-2 w-44">
//                 {p.status === "pending" ? (
//                   <select
//                     value={p.status}
//                     onChange={(e) => updateStatus(p.payment_id, e.target.value)}
//                     className="px-2 py-1 border border-gray-300 rounded-md font-medium bg-white cursor-pointer text-sm w-24" /* Reduced width */
//                   >
//                     <option value="pending" disabled>Pending</option>
//                     <option value="paid">Paid</option>
//                     <option value="failed">Failed</option>
//                   </select>
//                 ) : (
//                   <span
//                     className={`font-bold ${
//                       p.status === "paid" ? "text-green-700" : "text-green-700"
//                     }`}
//                   >
//                     {p.status === "paid" ? "Successful" : "Successful"}
//                   </span>
//                 )}

//                 <button
//                   onClick={() => handleDelete(p.payment_id)}
//                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md font-medium transition text-sm w-16"
//                 >
//                   Delete
//                 </button>
//               </div>
//             </td>
//           </tr>
//         ))}
//       </tbody>
//         </table>
//       </div>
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

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const VerifyPayment = () => {
  const [payments, setPayments] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false
  });
  const tableRef = useRef(null);

  // Helper function to load scripts dynamically
  const loadScript = (src) => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  };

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

  // Export to Excel function
  const exportToExcel = async () => {
    if (!payments.length) {
      setMessage({ text: 'No data to export', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, excel: true }));

    try {
      // Load SheetJS from CDN
      await loadScript('https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js');
      
      const worksheet = window.XLSX.utils.json_to_sheet(
        payments.map((payment, index) => ({
          '#': index + 1,
          'Payment ID': payment.payment_id,
          'User': payment.user_name || '-',
          'Booking ID': payment.booking_id || '-',
          'Type': payment.bookable_type === 'tour' ? 'Tour' : 'Package',
          'Amount': `RM ${payment.amount ? parseFloat(payment.amount).toFixed(2) : "0.00"}`,
          'Status': payment.status === "paid" ? "Paid" : payment.status === "failed" ? "Failed" : "Pending",
          'Transaction Date': formatDate(payment.transaction_date),
          'Payment Proof': payment.payment_proof || '-',
          'Managed By': payment.admin_name || '-'
        }))
      );
      
      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");
      window.XLSX.writeFile(workbook, "Payments.xlsx", { compression: true });
    } catch (err) {
      console.error("Excel export error:", err);
      setMessage({ text: 'Failed to export to Excel', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, excel: false }));
    }
  };

  // Export to PDF function
  const exportToPDF = async () => {
    if (!payments.length) {
      setMessage({ text: 'No data to export', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, pdf: true }));

    try {
      // Load jsPDF and autotable from CDN
      await Promise.all([
        loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'),
        loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js')
      ]);

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const title = "Payment Records";
      const headers = [
        '#',
        'Payment ID',
        'User',
        'Booking ID',
        'Type',
        'Amount',
        'Status',
        'Transaction Date',
        'Payment Proof',
        'Managed By'
      ];
      
      const data = payments.map((payment, index) => [
        index + 1,
        payment.payment_id,
        payment.user_name || '-',
        payment.booking_id || '-',
        payment.bookable_type === 'tour' ? 'Tour' : 'Package',
        `RM ${payment.amount ? parseFloat(payment.amount).toFixed(2) : "0.00"}`,
        payment.status === "paid" ? "Paid" : payment.status === "failed" ? "Failed" : "Pending",
        formatDate(payment.transaction_date),
        payment.payment_proof || '-',
        payment.admin_name || '-'
      ]);

      doc.text(title, 14, 15);
      doc.autoTable({
        head: [headers],
        body: data,
        startY: 20,
        theme: 'grid',
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: 'bold'
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245]
        },
        margin: { top: 20 }
      });

      doc.save('Payments.pdf');
    } catch (err) {
      console.error("PDF export error:", err);
      setMessage({ text: 'Failed to export to PDF', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, pdf: false }));
    }
  };

  // Print function
  const printTable = () => {
    if (!payments.length) {
      setMessage({ text: 'No data to print', type: 'error' });
      return;
    }

    setExportLoading(prev => ({ ...prev, print: true }));

    try {
      const printWindow = window.open('', '_blank');
      const title = "Payment Records";
      
      const htmlContent = `
        <html>
          <head>
            <title>${title}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { color: #333; text-align: center; margin-bottom: 20px; }
              table { width: 100%; border-collapse: collapse; margin-top: 10px; }
              th { background-color: #2980b9; color: white; padding: 10px; text-align: left; }
              td { padding: 8px 10px; border: 1px solid #ddd; }
              tr:nth-child(even) { background-color: #f8f9fa; }
              @media print {
                @page { size: landscape; margin: 10mm; }
                body { margin: 0; font-size: 12px; }
                .no-print { display: none !important; }
                table { width: 100% !important; }
                th, td { padding: 6px 8px; }
              }
            </style>
          </head>
          <body>
            <h1>${title}</h1>
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Payment ID</th>
                  <th>User</th>
                  <th>Booking ID</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Transaction Date</th>
                  <th>Payment Proof</th>
                  <th>Managed By</th>
                </tr>
              </thead>
              <tbody>
                ${payments.map((payment, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${payment.payment_id}</td>
                    <td>${payment.user_name || '-'}</td>
                    <td>${payment.booking_id || '-'}</td>
                    <td>${payment.bookable_type === 'tour' ? 'Tour' : 'Package'}</td>
                    <td>RM ${payment.amount ? parseFloat(payment.amount).toFixed(2) : "0.00"}</td>
                    <td>${payment.status === "paid" ? "Paid" : payment.status === "failed" ? "Failed" : "Pending"}</td>
                    <td>${formatDate(payment.transaction_date)}</td>
                    <td>${payment.payment_proof || '-'}</td>
                    <td>${payment.admin_name || '-'}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <div class="no-print" style="margin-top: 30px; text-align: center;">
              <button onclick="window.print()" style="
                padding: 8px 20px;
                background: #2980b9;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                transition: background 0.2s;
              ">
                Print
              </button>
              <button onclick="window.close()" style="
                padding: 8px 20px;
                background: #dc3545;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                font-size: 14px;
                margin-left: 15px;
                transition: background 0.2s;
              ">
                Close
              </button>
            </div>
            <script>
              // Auto-print when window loads
              window.onload = function() {
                setTimeout(() => {
                  window.print();
                }, 300);
              };
            </script>
          </body>
        </html>
      `;

      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.close();
    } catch (err) {
      console.error("Print error:", err);
      setMessage({ text: 'Failed to open print window', type: 'error' });
    } finally {
      setExportLoading(prev => ({ ...prev, print: false }));
    }
  };
    const updateStatus = async (payment_id, status) => {
  try {
    const res = await api.post("/verify_payment", { payment_id, status });
    console.log("Update response:", res.data); // Log response

    if (res.data.message) {
      setMessage({ text: res.data.message, type: "success" });
      setPayments(prev => prev.map(p => 
        p.payment_id === payment_id ? { ...p, status } : p
      ));
    } else {
      console.error("Unexpected response format:", res.data);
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: "24px", margin: 0, color: "#333" }}>
          💳 Verify Payments
        </h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            onClick={exportToExcel} 
            style={{
              padding: '8px 16px',
              backgroundColor: '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              transition: 'background-color 0.2s',
              opacity: (loading || payments.length === 0 || exportLoading.excel) ? 0.7 : 1,
              pointerEvents: (loading || payments.length === 0 || exportLoading.excel) ? 'none' : 'auto'
            }}
          >
            {exportLoading.excel ? 'Exporting...' : 'Export to Excel'}
          </button>
          <button 
            onClick={exportToPDF} 
            style={{
              padding: '8px 16px',
              backgroundColor: '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              transition: 'background-color 0.2s',
              opacity: (loading || payments.length === 0 || exportLoading.pdf) ? 0.7 : 1,
              pointerEvents: (loading || payments.length === 0 || exportLoading.pdf) ? 'none' : 'auto'
            }}
          >
            {exportLoading.pdf ? 'Exporting...' : 'Export to PDF'}
          </button>
          <button 
            onClick={printTable} 
            style={{
              padding: '8px 16px',
              backgroundColor: '#2c3e50',
              color: '#fff',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
              transition: 'background-color 0.2s',
              opacity: (loading || payments.length === 0 || exportLoading.print) ? 0.7 : 1,
              pointerEvents: (loading || payments.length === 0 || exportLoading.print) ? 'none' : 'auto'
            }}
          >
            {exportLoading.print ? 'Preparing...' : 'Print'}
          </button>
        </div>
      </div>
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
                '#','Payment ID', 'User', 'Booking ID', 'Bookable Type', 'Amount', 'Status',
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
            <td className="px-4 py-3">{p.bookable_type === 'tour' ? 'Tour' : 'Package'}</td>
            <td className="px-4 py-3">RM {p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}</td>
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
                ? "Paid"
                : p.status === "failed"
                ? "Failed"
                : "Pending"}
            </td>
            <td className="px-4 py-3">{formatDate(p.transaction_date)}</td>
            <td className="px-4 py-3">{p.payment_proof || "-"}</td>
            <td className="px-4 py-3">{p.admin_name || "-"}</td>

            {/* CONDITIONAL ACTIONS */}
            <td className="px-4 py-3">
              {/* <div className="flex items-center gap-2 flex-wrap"> */}
              <div className="flex items-center justify-between gap-2 w-44">
                {p.status === "pending" ? (
                  <select
                    value={p.status}
                    onChange={(e) => updateStatus(p.payment_id, e.target.value)}
                    className="px-2 py-1 border border-gray-300 rounded-md font-medium bg-white cursor-pointer text-sm w-24" /* Reduced width */
                  >
                    <option value="pending" disabled>Pending</option>
                    <option value="paid">Paid</option>
                    <option value="failed">Failed</option>
                  </select>
                ) : (
                  <span
                    className={`font-bold ${
                      p.status === "paid" ? "text-green-700" : "text-green-700"
                    }`}
                  >
                    {p.status === "paid" ? "Successful" : "Successful"}
                  </span>
                )}

                <button
                  onClick={() => handleDelete(p.payment_id)}
                 className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md font-medium transition text-sm w-16"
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
  padding: "14px 16px",
  borderBottom: "1px solid #ddd",
};

export default VerifyPayment;