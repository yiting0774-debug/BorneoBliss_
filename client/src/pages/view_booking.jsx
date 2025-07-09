// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:5174",
//   withCredentials: true,
// });

// const ViewBookings = () => {
//   const [bookings, setBookings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [message, setMessage] = useState({ text: "", type: "" });
//   const [exportLoading, setExportLoading] = useState({
//     excel: false,
//     pdf: false,
//     print: false,
//   });
//   const tableRef = useRef(null);

//   const loadScript = (src) => {
//     return new Promise((resolve, reject) => {
//       if (document.querySelector(`script[src="${src}"]`)) {
//         resolve();
//         return;
//       }
//       const script = document.createElement("script");
//       script.src = src;
//       script.onload = resolve;
//       script.onerror = reject;
//       document.head.appendChild(script);
//     });
//   };

//   useEffect(() => {
//     const fetchBookings = async () => {
//       try {
//         setLoading(true);
//         const response = await api.get("/view_booking");
//         setBookings(response.data.data || []);
//         setError(null);
//       } catch (err) {
//         setError(err.response?.data?.message || "Failed to fetch bookings");
//         showMessage("Failed to load bookings", "error");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBookings();
//   }, []);

//   const exportToExcel = async () => {
//     if (!bookings.length) {
//       showMessage("No data to export", "error");
//       return;
//     }

//     setExportLoading((prev) => ({ ...prev, excel: true }));

//     try {
//       // Load SheetJS from CDN
//       await loadScript(
//         "https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js"
//       );

//       const worksheet = window.XLSX.utils.json_to_sheet(
//         bookings.map((booking, index) => ({
//           "#": index + 1,
//           "Booking ID": booking.booking_id,
//           User: booking.user_name || "-",
//           "Bookable ID": booking.bookable_id || "-",
//           Type: booking.bookable_type === "tour" ? "Tour" : "Package",
//           "Check-In Date": booking.check_in_date
//             ? formatDate(booking.check_in_date)
//             : "-",
//           "Check-Out Date": booking.check_out_date
//             ? formatDate(booking.check_out_date)
//             : "-",
//           Tickets: booking.ticket_count || "0",
//           Price: `RM ${
//             booking.price ? parseFloat(booking.price).toFixed(2) : "0.00"
//           }`,
//           Status:
//             booking.status === "confirmed"
//               ? "Confirmed"
//               : booking.status === "cancelled"
//               ? "Cancelled"
//               : "Pending",
//           "Managed By": booking.admin_name || "-",
//         }))
//       );

//       const workbook = window.XLSX.utils.book_new();
//       window.XLSX.utils.book_append_sheet(workbook, worksheet, "Bookings");
//       window.XLSX.writeFile(workbook, "Bookings.xlsx", { compression: true });
//     } catch (err) {
//       console.error("Excel export error:", err);
//       showMessage("Failed to export to Excel", "error");
//     } finally {
//       setExportLoading((prev) => ({ ...prev, excel: false }));
//     }
//   };

//   const exportToPDF = async () => {
//     if (!bookings.length) {
//       showMessage("No data to export", "error");
//       return;
//     }

//     setExportLoading((prev) => ({ ...prev, pdf: true }));

//     try {
//       await Promise.all([
//         loadScript(
//           "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
//         ),
//         loadScript(
//           "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"
//         ),
//       ]);

//       const { jsPDF } = window.jspdf;
//       const doc = new jsPDF();
//       const title = "Booking Records";
//       const headers = [
//         "#",
//         "Booking ID",
//         "User",
//         "Tour/Package Name",
//         "Type",
//         "Check-In Date",
//         "Check-Out Date",
//         "Tickets",
//         "Price",
//         "Status",
//         "Managed By",
//       ];

//       const data = bookings.map((booking, index) => [
//         index + 1,
//         booking.booking_id,
//         booking.user_name || "-",
//         booking.bookable_id || "-",
//         booking.bookable_type === "tour" ? "Tour" : "Package",
//         booking.check_in_date ? formatDate(booking.check_in_date) : "-",
//         booking.check_out_date ? formatDate(booking.check_out_date) : "-",
//         booking.ticket_count || "0",
//         `RM ${booking.price ? parseFloat(booking.price).toFixed(2) : "0.00"}`,
//         booking.status === "confirmed"
//           ? "Confirmed"
//           : booking.status === "cancelled"
//           ? "Cancelled"
//           : "Pending",
//         booking.admin_name || "-",
//       ]);

//       doc.text(title, 14, 15);
//       doc.autoTable({
//         head: [headers],
//         body: data,
//         startY: 20,
//         theme: "grid",
//         headStyles: {
//           fillColor: [41, 128, 185],
//           textColor: 255,
//           fontStyle: "bold",
//         },
//         alternateRowStyles: {
//           fillColor: [245, 245, 245],
//         },
//         margin: { top: 20 },
//       });

//       doc.save("Bookings.pdf");
//     } catch (err) {
//       console.error("PDF export error:", err);
//       showMessage("Failed to export to PDF", "error");
//     } finally {
//       setExportLoading((prev) => ({ ...prev, pdf: false }));
//     }
//   };

//   // Print function
//   const printTable = () => {
//     if (!bookings.length) {
//       showMessage("No data to print", "error");
//       return;
//     }

//     setExportLoading((prev) => ({ ...prev, print: true }));

//     try {
//       const printWindow = window.open("", "_blank");
//       const title = "Booking Records";

//       const htmlContent = `
//         <html>
//           <head>
//             <title>${title}</title>
//             <style>
//               body { font-family: Arial, sans-serif; margin: 20px; }
//               h1 { color: #333; text-align: center; margin-bottom: 20px; }
//               table { width: 100%; border-collapse: collapse; margin-top: 10px; }
//               th { background-color: #2980b9; color: white; padding: 10px; text-align: left; }
//               td { padding: 8px 10px; border: 1px solid #ddd; }
//               tr:nth-child(even) { background-color: #f8f9fa; }
//               @media print {
//                 @page { size: landscape; margin: 10mm; }
//                 body { margin: 0; font-size: 12px; }
//                 .no-print { display: none !important; }
//                 table { width: 100% !important; }
//                 th, td { padding: 6px 8px; }
//               }
//             </style>
//           </head>
//           <body>
//             <h1>${title}</h1>
//             <table>
//               <thead>
//                 <tr>
//                   <th>#</th>
//                   <th>Booking ID</th>
//                   <th>User</th>
//                   <th>Tour/Package Name</th>
//                   <th>Type</th>
//                   <th>Check-In Date</th>
//                   <th>Check-Out Date</th>
//                   <th>Tickets</th>
//                   <th>Price</th>
//                   <th>Status</th>
//                   <th>Managed By</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 ${bookings
//                   .map(
//                     (booking, index) => `
//                   <tr>
//                     <td>${index + 1}</td>
//                     <td>${booking.booking_id}</td>
//                     <td>${booking.user_name || "-"}</td>
//                     <td>${booking.bookable_id || "-"}</td>
//                     <td>${
//                       booking.bookable_type === "tour" ? "Tour" : "Package"
//                     }</td>
//                     <td>${
//                       booking.check_in_date
//                         ? formatDate(booking.check_in_date)
//                         : "-"
//                     }</td>
//                     <td>${
//                       booking.check_out_date
//                         ? formatDate(booking.check_out_date)
//                         : "-"
//                     }</td>
//                     <td>${booking.ticket_count || "0"}</td>
//                     <td>RM ${
//                       booking.price
//                         ? parseFloat(booking.price).toFixed(2)
//                         : "0.00"
//                     }</td>
//                     <td>${
//                       booking.status === "confirmed"
//                         ? "Confirmed"
//                         : booking.status === "cancelled"
//                         ? "Cancelled"
//                         : "Pending"
//                     }</td>
//                     <td>${booking.admin_name || "-"}</td>
//                   </tr>
//                 `
//                   )
//                   .join("")}
//               </tbody>
//             </table>
//             <div class="no-print" style="margin-top: 30px; text-align: center;">
//               <button onclick="window.print()" style="
//                 padding: 8px 20px;
//                 background: #2980b9;
//                 color: white;
//                 border: none;
//                 border-radius: 4px;
//                 cursor: pointer;
//                 font-size: 14px;
//                 transition: background 0.2s;
//               ">
//                 Print
//               </button>
//               <button onclick="window.close()" style="
//                 padding: 8px 20px;
//                 background: #dc3545;
//                 color: white;
//                 border: none;
//                 border-radius: 4px;
//                 cursor: pointer;
//                 font-size: 14px;
//                 margin-left: 15px;
//                 transition: background 0.2s;
//               ">
//                 Close
//               </button>
//             </div>
//             <script>
//               // Auto-print when window loads
//               window.onload = function() {
//                 setTimeout(() => {
//                   window.print();
//                 }, 300);
//               };
//             </script>
//           </body>
//         </html>
//       `;

//       printWindow.document.open();
//       printWindow.document.write(htmlContent);
//       printWindow.document.close();
//     } catch (err) {
//       console.error("Print error:", err);
//       showMessage("Failed to open print window", "error");
//     } finally {
//       setExportLoading((prev) => ({ ...prev, print: false }));
//     }
//   };
//   const handleUpdateStatus = async (id, status) => {
//     try {
//       await api.post("/view_booking", {
//         booking_id: id,
//         status,
//       });
//       setBookings(
//         bookings.map((booking) =>
//           booking.booking_id === id ? { ...booking, status } : booking
//         )
//       );
//       showMessage("Status updated successfully", "success");
//     } catch {
//       showMessage("Failed to update status", "error");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this booking?"))
//       return;

//     try {
//       await api.delete(`/api/bookings/${id}`);
//       setBookings(bookings.filter((booking) => booking.booking_id !== id));
//       showMessage("Booking deleted successfully", "success");
//     } catch {
//       showMessage("Failed to delete booking", "error");
//     }
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return "-";
//     try {
//       const date = new Date(dateString);
//       return isNaN(date.getTime()) ? "-" : date.toLocaleDateString();
//     } catch {
//       return "-";
//     }
//   };

//   const showMessage = (text, type) => {
//     setMessage({ text, type });
//     setTimeout(() => {
//       setMessage({ text: "", type: "" });
//     }, 3000);
//   };

//   if (loading)
//     return <div className="text-center py-8">Loading bookings...</div>;
//   if (error)
//     return <div className="text-red-500 text-center py-8">{error}</div>;

//   return (
//     <div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif" }}>
//       <div style={{ marginBottom: "20px" }}>
//         <h2
//           style={{
//             fontSize: "24px",
//             margin: 0,
//             color: "#333",
//             marginBottom: "10px",
//           }}
//         >
//           🗓️ Bookings Management
//         </h2>
//         <div
//           style={{
//             display: "flex",
//             gap: "5px",
//             marginBottom: "10px",
//             marginTop: "20px",
//           }}
//         >
//           {[
//             {
//               label: exportLoading.excel ? "Exporting..." : "Export to Excel",
//               onClick: exportToExcel,
//               disabled: loading || bookings.length === 0 || exportLoading.excel,
//             },
//             {
//               label: exportLoading.pdf ? "Exporting..." : "Export to PDF",
//               onClick: exportToPDF,
//               disabled: loading || bookings.length === 0 || exportLoading.pdf,
//             },
//             {
//               label: exportLoading.print ? "Preparing..." : "Print",
//               onClick: printTable,
//               disabled: loading || bookings.length === 0 || exportLoading.print,
//             },
//           ].map((btn, idx) => (
//             <button
//               key={idx}
//               onClick={btn.onClick}
//               style={{
//                 padding: "8px 16px",
//                 backgroundColor: "#2c3e50",
//                 color: "#fff",
//                 border: "none",
//                 borderRadius: "5px",
//                 cursor: btn.disabled ? "not-allowed" : "pointer",
//                 display: "flex",
//                 alignItems: "center",
//                 gap: "8px",
//                 fontSize: "14px",
//                 transition: "background-color 0.2s",
//                 opacity: btn.disabled ? 0.7 : 1,
//                 pointerEvents: btn.disabled ? "none" : "auto",
//               }}
//             >
//               {btn.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Toast Message */}
//       {message.text && (
//         <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full">
//           <div
//             className={`rounded-lg px-4 py-3 shadow-lg flex items-center gap-3 ${
//               message.type === "success"
//                 ? "bg-green-100 text-green-800 border border-green-200"
//                 : "bg-red-100 text-red-800 border border-red-200"
//             }`}
//           >
//             <svg
//               className="w-5 h-5 flex-shrink-0"
//               fill="currentColor"
//               viewBox="0 0 20 20"
//             >
//               {message.type === "success" ? (
//                 <path
//                   fillRule="evenodd"
//                   d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                   clipRule="evenodd"
//                 />
//               ) : (
//                 <path
//                   fillRule="evenodd"
//                   d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
//                   clipRule="evenodd"
//                 />
//               )}
//             </svg>
//             <span>{message.text}</span>
//           </div>
//         </div>
//       )}

//       {/* Bookings Table */}
//       <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
//         <table className="w-full text-sm text-left" ref={tableRef}>
//           <thead className="bg-blue-800 text-white">
//             <tr>
//               {[
//                 "#",
//                 "Booking ID",
//                 "User",
//                 "Bookable ID",
//                 "Bookable Type",
//                 "Check-In Date",
//                 "Check-Out Date",
//                 "Tickets",
//                 "Price",
//                 "Status",
//                 "Managed By",
//                 "Action",
//               ].map((col) => (
//                 <th key={col} className="px-4 py-3 font-medium">
//                   {col}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {bookings.map((booking, index) => (
//               <tr
//                 key={booking.booking_id}
//                 className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition"
//               >
//                 <td className="px-4 py-3">{index + 1}</td>
//                 <td className="px-4 py-3">{booking.booking_id}</td>
//                 <td className="px-4 py-3">{booking.user_name}</td>
//                 <td className="px-4 py-3">{booking.bookable_id}</td>
//                 <td className="px-4 py-3">{booking.bookable_type}</td>
//                 <td className="px-4 py-3">
//                   {booking.check_in_date
//                     ? formatDate(booking.check_in_date)
//                     : "-"}
//                 </td>
//                 <td className="px-4 py-3">
//                   {booking.check_out_date
//                     ? formatDate(booking.check_out_date)
//                     : "-"}
//                 </td>
//                 <td className="px-4 py-3">{booking.ticket_count}</td>
//                 <td className="px-4 py-3">RM{booking.price}</td>
//                 <td
//                   className={`px-4 py-3 font-bold rounded-md ${
//                     booking.status === "confirmed"
//                       ? "text-green-700"
//                       : booking.status === "cancelled"
//                       ? "text-red-700"
//                       : "text-gray-700"
//                   }`}
//                 >
//                   {booking.status === "confirmed"
//                     ? "Confirmed"
//                     : booking.status === "cancelled"
//                     ? "Cancelled"
//                     : "Pending"}
//                 </td>
//                 <td className="px-4 py-3">{booking.admin_name || "-"}</td>
//                 <td className="px-4 py-3">
//                   <div className="flex items-center justify-between gap-2 w-44">
//                     {booking.status === "pending" ? (
//                       <select
//                         value={booking.status}
//                         onChange={(e) =>
//                           handleUpdateStatus(booking.booking_id, e.target.value)
//                         }
//                         className="px-2 py-1 border border-gray-300 rounded-md font-medium bg-white cursor-pointer text-sm w-24"
//                       >
//                         <option value="pending" disabled>
//                           Pending
//                         </option>
//                         <option value="confirmed">Confirmed</option>
//                         <option value="cancelled">Cancelled</option>
//                       </select>
//                     ) : (
//                       <span
//                         className={`font-bold ${
//                           booking.status === "confirmed"
//                             ? "text-green-700"
//                             : "text-green-700"
//                         }`}
//                       >
//                         {booking.status === "confirmed"
//                           ? "Successful"
//                           : "Successful"}
//                       </span>
//                     )}
//                     <button
//                       onClick={() => handleDelete(booking.booking_id)}
//                       className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md font-medium transition text-sm w-16"
//                     >
//                       Delete
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ViewBookings;

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const ViewBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [message, setMessage] = useState({ text: "", type: "" });
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false,
  });
  const tableRef = useRef(null);

  const loadScript = (src) => {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const response = await api.get("/view_booking");
        setBookings(response.data.data || []);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch bookings");
        showMessage("Failed to load bookings", "error");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const exportToExcel = async () => {
    if (!bookings.length) {
      showMessage("No data to export", "error");
      return;
    }

    setExportLoading((prev) => ({ ...prev, excel: true }));

    try {
      // Load SheetJS from CDN
      await loadScript(
        "https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js"
      );

      const worksheet = window.XLSX.utils.json_to_sheet(
        bookings.map((booking, index) => ({
          "#": index + 1,
          "Booking ID": booking.booking_id,
          User: booking.user_name || "-",
          // "Bookable ID": booking.bookable_id || "-",
          "Resource Name": booking.resource_name || "-",
          Type: booking.bookable_type === "tour" ? "Tour" : "Package",
          "Check-In Date": booking.check_in_date
            ? formatDate(booking.check_in_date)
            : "-",
          "Check-Out Date": booking.check_out_date
            ? formatDate(booking.check_out_date)
            : "-",
          Tickets: booking.ticket_count || "0",
          Price: `RM ${
            booking.price ? parseFloat(booking.price).toFixed(2) : "0.00"
          }`,
          Status:
            booking.status === "confirmed"
              ? "Confirmed"
              : booking.status === "cancelled"
              ? "Cancelled"
              : "Pending",
          "Managed By": booking.admin_name || "-",
        }))
      );

      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, "Bookings");
      window.XLSX.writeFile(workbook, "Bookings.xlsx", { compression: true });
    } catch (err) {
      console.error("Excel export error:", err);
      showMessage("Failed to export to Excel", "error");
    } finally {
      setExportLoading((prev) => ({ ...prev, excel: false }));
    }
  };

  const exportToPDF = async () => {
    if (!bookings.length) {
      showMessage("No data to export", "error");
      return;
    }

    setExportLoading((prev) => ({ ...prev, pdf: true }));

    try {
      await Promise.all([
        loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
        ),
        loadScript(
          "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"
        ),
      ]);

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const title = "Booking Records";
      const headers = [
        "#",
        "Booking ID",
        "User",
        "Tour/Package Name",
        "Type",
        "Check-In Date",
        "Check-Out Date",
        "Tickets",
        "Price",
        "Status",
        "Managed By",
      ];

      const data = bookings.map((booking, index) => [
        index + 1,
        booking.booking_id,
        booking.user_name || "-",
        // booking.bookable_id || "-",
        booking.resource_name || "-",
        booking.bookable_type === "tour" ? "Tour" : "Package",
        booking.check_in_date ? formatDate(booking.check_in_date) : "-",
        booking.check_out_date ? formatDate(booking.check_out_date) : "-",
        booking.ticket_count || "0",
        `RM ${booking.price ? parseFloat(booking.price).toFixed(2) : "0.00"}`,
        booking.status === "confirmed"
          ? "Confirmed"
          : booking.status === "cancelled"
          ? "Cancelled"
          : "Pending",
        booking.admin_name || "-",
      ]);

      doc.text(title, 14, 15);
      doc.autoTable({
        head: [headers],
        body: data,
        startY: 20,
        theme: "grid",
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: "bold",
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        margin: { top: 20 },
      });

      doc.save("Bookings.pdf");
    } catch (err) {
      console.error("PDF export error:", err);
      showMessage("Failed to export to PDF", "error");
    } finally {
      setExportLoading((prev) => ({ ...prev, pdf: false }));
    }
  };

  // Print function
  const printTable = () => {
    if (!bookings.length) {
      showMessage("No data to print", "error");
      return;
    }

    setExportLoading((prev) => ({ ...prev, print: true }));

    try {
      const printWindow = window.open("", "_blank");
      const title = "Booking Records";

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
                  <th>Booking ID</th>
                  <th>User</th>
                  <th>Tour/Package Name</th>
                  <th>Type</th>
                  <th>Check-In Date</th>
                  <th>Check-Out Date</th>
                  <th>Tickets</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Managed By</th>
                </tr>
              </thead>
              <tbody>
                ${bookings
                  .map(
                    (booking, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${booking.booking_id}</td>
                    <td>${booking.user_name || "-"}</td>
                    <td>${booking.resource_name || "-"}</td>
                    <td>${
                      booking.bookable_type === "tour" ? "Tour" : "Package"
                    }</td>
                    <td>${
                      booking.check_in_date
                        ? formatDate(booking.check_in_date)
                        : "-"
                    }</td>
                    <td>${
                      booking.check_out_date
                        ? formatDate(booking.check_out_date)
                        : "-"
                    }</td>
                    <td>${booking.ticket_count || "0"}</td>
                    <td>RM ${
                      booking.price
                        ? parseFloat(booking.price).toFixed(2)
                        : "0.00"
                    }</td>
                    <td>${
                      booking.status === "confirmed"
                        ? "Confirmed"
                        : booking.status === "cancelled"
                        ? "Cancelled"
                        : "Pending"
                    }</td>
                    <td>${booking.admin_name || "-"}</td>
                  </tr>
                `
                  )
                  .join("")}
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
      showMessage("Failed to open print window", "error");
    } finally {
      setExportLoading((prev) => ({ ...prev, print: false }));
    }
  };
  const handleUpdateStatus = async (id, status) => {
    try {
      await api.post("/view_booking", {
        booking_id: id,
        status,
      });
      setBookings(
        bookings.map((booking) =>
          booking.booking_id === id ? { ...booking, status } : booking
        )
      );
      showMessage("Status updated successfully", "success");
    } catch {
      showMessage("Failed to update status", "error");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?"))
      return;

    try {
      await api.delete(`/api/bookings/${id}`);
      setBookings(bookings.filter((booking) => booking.booking_id !== id));
      showMessage("Booking deleted successfully", "success");
    } catch {
      showMessage("Failed to delete booking", "error");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? "-" : date.toLocaleDateString();
    } catch {
      return "-";
    }
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => {
      setMessage({ text: "", type: "" });
    }, 3000);
  };

  if (loading)
    return <div className="text-center py-8">Loading bookings...</div>;
  if (error)
    return <div className="text-red-500 text-center py-8">{error}</div>;

  return (
    <div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif" }}>
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          background: "#f8f9fa",
          border: "1px solid #dee2e6",
          cursor: "pointer",
          fontSize: "14px",
          display: "flex",
          alignItems: "center",
          gap: "5px",
          color: "#333",
          padding: "8px 15px",
          borderRadius: "5px",
          marginBottom: "15px",
          transition: "all 0.2s",
          ":hover": {
            backgroundColor: "#e9ecef",
            borderColor: "#ced4da",
          },
        }}
      >
        ← Back
      </button>

      <div style={{ marginBottom: "20px" }}>
        <h2
          style={{
            fontSize: "24px",
            margin: 0,
            color: "#333",
            marginBottom: "10px",
          }}
        >
          🗓️ Bookings Management
        </h2>
        <div
          style={{
            display: "flex",
            gap: "5px",
            marginBottom: "10px",
            marginTop: "20px",
          }}
        >
          {[
            {
              label: exportLoading.excel ? "Exporting..." : "Export to Excel",
              onClick: exportToExcel,
              disabled: loading || bookings.length === 0 || exportLoading.excel,
            },
            {
              label: exportLoading.pdf ? "Exporting..." : "Export to PDF",
              onClick: exportToPDF,
              disabled: loading || bookings.length === 0 || exportLoading.pdf,
            },
            {
              label: exportLoading.print ? "Preparing..." : "Print",
              onClick: printTable,
              disabled: loading || bookings.length === 0 || exportLoading.print,
            },
          ].map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
              style={{
                padding: "8px 16px",
                backgroundColor: "#2c3e50",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: btn.disabled ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "14px",
                transition: "background-color 0.2s",
                opacity: btn.disabled ? 0.7 : 1,
                pointerEvents: btn.disabled ? "none" : "auto",
              }}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Toast Message */}
      {message.text && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 max-w-md w-full">
          <div
            className={`rounded-lg px-4 py-3 shadow-lg flex items-center gap-3 ${
              message.type === "success"
                ? "bg-green-100 text-green-800 border border-green-200"
                : "bg-red-100 text-red-800 border border-red-200"
            }`}
          >
            <svg
              className="w-5 h-5 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              {message.type === "success" ? (
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              ) : (
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              )}
            </svg>
            <span>{message.text}</span>
          </div>
        </div>
      )}

      {/* Bookings Table */}
      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
        <table className="w-full text-sm text-left" ref={tableRef}>
          <thead className="bg-blue-800 text-white">
            <tr>
              {[
                "#",
                "Booking ID",
                "User",
                "Bookable ID",
                "Bookable Type",
                "Check-In Date",
                "Check-Out Date",
                "Tickets",
                "Price",
                "Status",
                "Managed By",
                "Action",
              ].map((col) => (
                <th key={col} className="px-4 py-3 font-medium">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking, index) => (
              <tr
                key={booking.booking_id}
                className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition"
              >
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{booking.booking_id}</td>
                <td className="px-4 py-3">{booking.user_name}</td>
                <td>{booking.resource_name || "-"}</td>
                <td className="px-4 py-3">{booking.bookable_type}</td>
                <td className="px-4 py-3">
                  {booking.check_in_date
                    ? formatDate(booking.check_in_date)
                    : "-"}
                </td>
                <td className="px-4 py-3">
                  {booking.check_out_date
                    ? formatDate(booking.check_out_date)
                    : "-"}
                </td>
                <td className="px-4 py-3">{booking.ticket_count}</td>
                <td className="px-4 py-3">RM{booking.price}</td>
                <td
                  className={`px-4 py-3 font-bold rounded-md ${
                    booking.status === "confirmed"
                      ? "text-green-700"
                      : booking.status === "cancelled"
                      ? "text-red-700"
                      : "text-gray-700"
                  }`}
                >
                  {booking.status === "confirmed"
                    ? "Confirmed"
                    : booking.status === "cancelled"
                    ? "Cancelled"
                    : "Pending"}
                </td>
                <td className="px-4 py-3">{booking.admin_name || "-"}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-between gap-2 w-44">
                    {booking.status === "pending" ? (
                      <select
                        value={booking.status}
                        onChange={(e) =>
                          handleUpdateStatus(booking.booking_id, e.target.value)
                        }
                        className="px-2 py-1 border border-gray-300 rounded-md font-medium bg-white cursor-pointer text-sm w-24"
                      >
                        <option value="pending" disabled>
                          Pending
                        </option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    ) : (
                      <span
                        className={`font-bold ${
                          booking.status === "confirmed"
                            ? "text-green-700"
                            : "text-green-700"
                        }`}
                      >
                        {booking.status === "confirmed"
                          ? "Successful"
                          : "Successful"}
                      </span>
                    )}
                    <button
                      onClick={() => handleDelete(booking.booking_id)}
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
    </div>
  );
};

export default ViewBookings;
