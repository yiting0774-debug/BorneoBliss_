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
    print: false,
  });

  const tableRef = useRef(null);

  const loadScript = (src) =>
    new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });

  useEffect(() => {
    const fetchPayments = async () => {
      setLoading(true);
      try {
        const res = await api.get("/verify_payment");
        const overridden = res.data.map((p) => ({ ...p, status: "pending" }));
        setPayments(overridden);
      } catch {
        setMessage({ text: "Failed to load payments.", type: "error" });
      } finally {
        setLoading(false);
      }
    };
    fetchPayments();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case "paid":
        return "bg-green-100 text-green-800 font-semibold px-2 py-1 rounded-md";
      case "failed":
        return "bg-red-100 text-red-800 font-semibold px-2 py-1 rounded-md";
      case "pending":
      default:
        return "bg-yellow-100 text-yellow-800 font-semibold px-2 py-1 rounded-md";
    }
  };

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
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Failed to update status.",
        type: "error",
      });
    }
  };

  const handleDelete = async (paymentId) => {
    if (!window.confirm("Are you sure you want to delete this payment?")) return;
    try {
      const res = await api.post("/verify_payment/delete", {
        payment_id: paymentId,
      });
      if (res.data.success) {
        setPayments((prev) => prev.filter((p) => p.payment_id !== paymentId));
        setMessage({ text: res.data.message, type: "success" });
      } else {
        setMessage({ text: "Error deleting payment.", type: "error" });
      }
    } catch {
      setMessage({ text: "Failed to delete payment.", type: "error" });
    }
  };

  const exportToExcel = async () => {
    if (!payments.length) {
      setMessage({ text: "No data to export", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, excel: true }));

    try {
      await loadScript("https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js");

      const worksheet = window.XLSX.utils.json_to_sheet(
        payments.map((payment, index) => ({
          "#": index + 1,
          "Payment ID": payment.payment_id,
          User: payment.user_name || "-",
          "Booking ID": payment.booking_id || "-",
          Type: payment.bookable_type === "tour" ? "Tour" : "Package",
          Amount: `RM ${payment.amount ? parseFloat(payment.amount).toFixed(2) : "0.00"}`,
          Status:
            payment.status === "paid"
              ? "Paid"
              : payment.status === "failed"
              ? "Failed"
              : "Pending",
          "Transaction Date": formatDate(payment.transaction_date),
          "Payment Proof": payment.payment_proof || "-",
          "Managed By": payment.admin_name || "-",
        }))
      );

      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");
      window.XLSX.writeFile(workbook, "Payments.xlsx", { compression: true });
    } catch {
      setMessage({ text: "Failed to export to Excel", type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, excel: false }));
    }
  };

  const exportToPDF = async () => {
    if (!payments.length) {
      setMessage({ text: "No data to export", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, pdf: true }));

    try {
      await Promise.all([
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"),
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"),
      ]);

      const { jsPDF } = window.jspdf;
      const doc = new jsPDF({ orientation: "landscape", unit: "mm", compress: true });

      doc.setFontSize(16);
      doc.text("Payment Records", 14, 15);

      const headers = [
        "#",
        "Payment ID",
        "User",
        "Booking ID",
        "Type",
        "Amount",
        "Status",
        "Transaction Date",
        "Payment Proof",
        "Managed By",
      ];

      const data = payments.map((payment, index) => [
        index + 1,
        payment.payment_id || "-",
        payment.user_name || "-",
        payment.booking_id || "-",
        payment.bookable_type === "tour" ? "Tour" : "Package",
        `RM ${payment.amount ? parseFloat(payment.amount).toFixed(2) : "0.00"}`,
        payment.status === "paid"
          ? "Paid"
          : payment.status === "failed"
          ? "Failed"
          : "Pending",
        payment.transaction_date ? formatDate(payment.transaction_date) : "-",
        payment.payment_proof || "-",
        payment.admin_name || "-",
      ]);

      doc.autoTable({
        head: [headers],
        body: data,
        startY: 20,
        theme: "grid",
        headStyles: { fillColor: [41, 128, 185], fontSize: 9 },
        styles: { fontSize: 8, cellPadding: 2, overflow: "linebreak" },
        alternateRowStyles: { fillColor: [245, 245, 245] },
        columnStyles: {
          0: { cellWidth: 8 },
          1: { cellWidth: 25 },
          2: { cellWidth: 20 },
          3: { cellWidth: 20 },
          4: { cellWidth: 15 },
          5: { cellWidth: 15 },
          6: { cellWidth: 15 },
          7: { cellWidth: 20 },
          8: { cellWidth: 30 },
          9: { cellWidth: 20 },
        },
      });

      doc.save("Payment_Records.pdf");
    } catch {
      setMessage({ text: "PDF export failed", type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, pdf: false }));
    }
  };

  const printTable = () => {
    if (!payments.length) {
      setMessage({ text: "No data to print", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, print: true }));

    try {
      const printWindow = window.open("", "_blank");
      const title = "Payment Records";

      const htmlContent = `
        <html>
          <head>
            <title>${title}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              h1 { color: #333; text-align: center; }
              table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              th, td { border: 1px solid #ccc; padding: 8px; text-align: left; }
              th { background-color: #2980b9; color: white; }
              tr:nth-child(even) { background-color: #f8f9fa; }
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
                ${payments
                  .map(
                    (p, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${p.payment_id}</td>
                    <td>${p.user_name || "-"}</td>
                    <td>${p.booking_id || "-"}</td>
                    <td>${p.bookable_type === "tour" ? "Tour" : "Package"}</td>
                    <td>RM ${p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}</td>
                    <td>${p.status}</td>
                    <td>${formatDate(p.transaction_date)}</td>
                    <td>${p.payment_proof || "-"}</td>
                    <td>${p.admin_name || "-"}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
            <script>
              window.onload = () => setTimeout(() => window.print(), 300);
            </script>
          </body>
        </html>
      `;

      printWindow.document.open();
      printWindow.document.write(htmlContent);
      printWindow.document.close();
    } catch {
      setMessage({ text: "Failed to open print window", type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, print: false }));
    }
  };

  return (
    <div className="p-8 font-sans">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        💳 Verify Payments
      </h2>

      {/* Export Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={exportToExcel}
          disabled={loading || exportLoading.excel}
          className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {exportLoading.excel ? "Exporting..." : "Export to Excel"}
        </button>
        <button
          onClick={exportToPDF}
          disabled={loading || exportLoading.pdf}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {exportLoading.pdf ? "Exporting..." : "Export to PDF"}
        </button>
        <button
          onClick={printTable}
          disabled={loading || exportLoading.print}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {exportLoading.print ? "Printing..." : "Print"}
        </button>
      </div>

      {/* Toast Message */}
      {message.text && (
        <div
          className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-lg shadow-md text-base font-medium ${
            message.type === "success"
              ? "bg-green-100 text-green-800 border border-green-300"
              : "bg-red-100 text-red-800 border border-red-300"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
        <table ref={tableRef} className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              {[
                "#",
                "Payment ID",
                "User",
                "Booking ID",
                "Bookable Type",
                "Amount",
                "Status",
                "Transaction Date",
                "Payment Proof",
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
            {payments.map((p, index) => (
              <tr
                key={p.payment_id}
                className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition"
              >
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{p.payment_id}</td>
                <td className="px-4 py-3">{p.user_name || "-"}</td>
                <td className="px-4 py-3">{p.booking_id || "-"}</td>
                <td className="px-4 py-3">{p.bookable_type === "tour" ? "Tour" : "Package"}</td>
                <td className="px-4 py-3">RM {p.amount ? parseFloat(p.amount).toFixed(2) : "0.00"}</td>
                <td className="px-4 py-3">
                  <span className={getStatusStyle(p.status)}>
                    {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                  </span>
                </td>
                <td className="px-4 py-3">{formatDate(p.transaction_date)}</td>
                <td className="px-4 py-3">
                  {p.payment_proof ? (
                    <a
                      href={`http://localhost:5173/uploads/${p.payment_proof}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      {p.payment_proof}
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td className="px-4 py-3">{p.admin_name || "-"}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {p.status === "pending" ? (
                      <select
                        value={p.status}
                        onChange={(e) => updateStatus(p.payment_id, e.target.value)}
                        className="px-2 py-1 border border-gray-300 rounded-md bg-white text-sm"
                      >
                        <option value="pending" disabled>
                          Pending
                        </option>
                        <option value="paid">Paid</option>
                        <option value="failed">Failed</option>
                      </select>
                    ) : (
                      <span className="text-green-700 font-semibold">Successful</span>
                    )}
                    <button
                      onClick={() => handleDelete(p.payment_id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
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

export default VerifyPayment;