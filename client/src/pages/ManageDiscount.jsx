import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ManageDiscount() {
  const [discounts, setDiscounts] = useState([]);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false,
  });
  // const [editingId, setEditingId] = useState(null);
  // const [editedDiscount, setEditedDiscount] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetchDiscounts();
  }, []);

  const fetchDiscounts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5174/manage_discounts",
        {
          withCredentials: true,
        }
      );

      if (Array.isArray(response.data)) {
        setDiscounts(response.data);
        setMessage({ text: "", type: "" });
      } else {
        setMessage({ text: "Failed to fetch discounts.", type: "error" });
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.error || "Error fetching discounts.",
        type: "error",
      });
    }
  };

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

  const exportToExcel = async () => {
    if (!discounts.length) {
      setMessage({ text: "No data to export", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, excel: true }));

    try {
      await loadScript(
        "https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js"
      );

      const worksheet = window.XLSX.utils.json_to_sheet(
        discounts.map((discount, index) => ({
          "#": index + 1,
          ID: discount.id,
          Name: discount.name,
          Type:
            discount.discount_type === "percentage" ? "Percentage" : "Fixed",
          Value:
            discount.discount_type === "percentage"
              ? `${discount.discount_value}`
              : `${discount.discount_value}`,
          "Code Required": discount.code_required ? "Yes" : "No",
          "Promo Code": discount.code_required ? discount.promo_code : "—",
          "Valid From": discount.valid_from
            ? new Date(discount.valid_from).toLocaleString()
            : "—",
          "Valid To": discount.valid_to
            ? new Date(discount.valid_to).toLocaleString()
            : "—",
          Status: discount.is_active ? "Active" : "Inactive",
        }))
      );

      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, "Discounts");
      window.XLSX.writeFile(workbook, "Discount_Records.xlsx", {
        compression: true,
      });
    } catch (err) {
      console.error("Excel export error:", err);
      setMessage({ text: "Failed to export to Excel", type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, excel: false }));
    }
  };

  const exportToPDF = async () => {
    if (!discounts.length) {
      setMessage({ text: "No data to export", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, pdf: true }));

    try {
      const loadWithRetry = async (url, retries = 3) => {
        for (let i = 0; i < retries; i++) {
          try {
            await loadScript(url);
            return;
          } catch (err) {
            if (i === retries - 1) throw err;
            await new Promise((resolve) => setTimeout(resolve, 1000));
          }
        }
      };

      await Promise.race([
        Promise.all([
          loadWithRetry(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"
          ),
          loadWithRetry(
            "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.28/jspdf.plugin.autotable.min.js"
          ),
        ]),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error("PDF export timed out")), 15000)
        ),
      ]);

      if (!window.jspdf?.jsPDF) {
        throw new Error("PDF library not loaded properly");
      }

      const { jsPDF } = window.jspdf;

      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        compress: true,
      });

      doc.setProperties({
        title: "Discount Records",
        subject: "Discount management records",
        author: "Your Application",
        keywords: "discounts, export, records",
      });

      const title = "Discount Records";
      const headers = [
        "#",
        "ID",
        "Name",
        "Type",
        "Value",
        "Code Required",
        "Promo Code",
        "Valid From",
        "Valid To",
        "Status",
      ];

      const data = discounts
        .map((discount, index) => {
          try {
            return [
              index + 1,
              discount.id,
              discount.name,
              discount.discount_type === "percentage" ? "Percentage" : "Fixed",
              discount.discount_type === "percentage"
                ? `${discount.discount_value}`
                : `${discount.discount_value}`,
              discount.code_required ? "Yes" : "No",
              discount.code_required ? discount.promo_code : "—",
              discount.valid_from
                ? new Date(discount.valid_from).toLocaleString()
                : "—",
              discount.valid_to
                ? new Date(discount.valid_to).toLocaleString()
                : "—",
              discount.is_active ? "Active" : "Inactive",
            ];
          } catch (err) {
            console.error("Error processing discount:", discount, err);
            return Array(headers.length).fill("ERROR");
          }
        })
        .filter((row) => !row.includes("ERROR"));

      doc.setFontSize(16);
      doc.text(title, 14, 15);
      doc.setFontSize(10);
      doc.text(`Page 1`, doc.internal.pageSize.width - 20, 15);

      const tableConfig = {
        head: [headers],
        startY: 20,
        theme: "grid",
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontStyle: "bold",
          fontSize: 9,
        },
        alternateRowStyles: {
          fillColor: [245, 245, 245],
        },
        margin: { top: 20 },
        styles: {
          fontSize: 8,
          cellPadding: 2,
          overflow: "linebreak",
          minCellHeight: 8,
        },
        columnStyles: {
          0: { cellWidth: 8 },
          1: { cellWidth: 15 },
          2: { cellWidth: 20 },
          3: { cellWidth: 15 },
          4: { cellWidth: 15 },
          5: { cellWidth: 15 },
          6: { cellWidth: 15 },
          7: { cellWidth: 20 },
          8: { cellWidth: 20 },
          9: { cellWidth: 15 },
        },
        didDrawPage: (data) => {
          doc.setFontSize(8);
          doc.text(
            `Page ${data.pageNumber} of ${data.pageCount}`,
            data.settings.margin.left,
            doc.internal.pageSize.height - 10
          );
        },
      };

      const itemsPerPage = 40;
      if (data.length > itemsPerPage) {
        let pageNumber = 1;

        for (let i = 0; i < data.length; i += itemsPerPage) {
          if (i > 0) {
            doc.addPage();
            pageNumber++;
            doc.text(
              `Page ${pageNumber}`,
              doc.internal.pageSize.width - 20,
              15
            );
          }

          const pageData = data.slice(i, i + itemsPerPage);
          doc.autoTable({
            ...tableConfig,
            body: pageData,
            pageNumber: pageNumber,
          });

          await new Promise((resolve) => setTimeout(resolve, 50));
        }
      } else {
        doc.autoTable({
          ...tableConfig,
          body: data,
          pageNumber: 1,
          pageCount: 1,
        });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      doc.save(`Discount_Records_${timestamp}.pdf`);
    } catch (err) {
      console.error("PDF export error:", err);
      setMessage({ text: `PDF export failed: ${err.message}`, type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, pdf: false }));
    }
  };

  const printTable = () => {
    if (!discounts.length) {
      setMessage({ text: "No data to print", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, print: true }));

    try {
      const printWindow = window.open("", "_blank");
      const title = "Discount Records";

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
                  <th>ID</th>
                  <th>Name</th>
                  <th>Type</th>
                  <th>Value</th>
                  <th>Promo Code</th>
                  <th>Valid From</th>
                  <th>Valid To</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${discounts
                  .map(
                    (discount, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${discount.id}</td>
                    <td>${discount.name}</td>
                    <td>${
                      discount.discount_type === "percentage"
                        ? "Percentage"
                        : "Fixed"
                    }</td>
                    <td>${
                      discount.discount_type === "percentage"
                        ? `${discount.discount_value}`
                        : `${discount.discount_value}`
                    }</td>
                    <td>${
                      discount.promo_code
                        ? `<span style="background-color: #dbeafe; color: #1e40af; padding: 2px 6px; border-radius: 4px;">${discount.promo_code}</span>`
                        : "—"
                    }</td>
                    <td>${
                      discount.valid_from
                        ? new Date(discount.valid_from).toLocaleString()
                        : "—"
                    }</td>
                    <td>${
                      discount.valid_to
                        ? new Date(discount.valid_to).toLocaleString()
                        : "—"
                    }</td>
                    <td>${
                      discount.is_active
                        ? '<span style="background-color: #dcfce7; color: #166534; padding: 2px 8px; border-radius: 9999px;">Active</span>'
                        : '<span style="background-color: #fee2e2; color: #991b1b; padding: 2px 8px; border-radius: 9999px;">Inactive</span>'
                    }</td>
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
      setMessage({ text: "Failed to open print window", type: "error" });
    } finally {
      setExportLoading((prev) => ({ ...prev, print: false }));
    }
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this discount?")) {
      return;
    }

    try {
      const res = await axios.delete(`http://localhost:5174/discounts/${id}`, {
        withCredentials: true,
      });

      if (res.data.success) {
        fetchDiscounts();
        setMessage({ text: "Discount deleted successfully.", type: "success" });
      } else {
        setMessage({
          text: res.data.message || "Delete failed.",
          type: "error",
        });
      }
    } catch (err) {
      setMessage({
        text: err.response?.data?.message || "Failed to delete discount.",
        type: "error",
      });
    }
  };

  // const handleSave = async (id) => {
  //   try {
  //     const res = await axios.put(
  //       `http://localhost:5174/discounts/${id}`,
  //       editedDiscount,
  //       { withCredentials: true }
  //     );
  //     if (res.data.success) {
  //       setEditingId(null);
  //       fetchDiscounts();
  //       setMessage({ text: "Discount updated successfully.", type: "success" });
  //     } else {
  //       setMessage({ text: "Update failed.", type: "error" });
  //     }
  //   } catch {
  //     setMessage({ text: "Error saving changes.", type: "error" });
  //   }
  // };

  const toggleActiveStatus = async (id, currentStatus) => {
    try {
      const res = await axios.patch(
        `http://localhost:5174/admin/discounts/${id}/status`,
        { is_active: !currentStatus },
        { withCredentials: true }
      );
      if (res.data.success) {
        fetchDiscounts();
        setMessage({
          text: `Discount ${
            !currentStatus ? "activated" : "deactivated"
          } successfully.`,
          type: "success",
        });
      }
    } catch {
      setMessage({ text: "Error updating status", type: "error" });
    }
  };
  const formatDate = (dateString) => {
    if (!dateString) return "-";

    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
  };
  // Shows like: "Jul 9, 2023"
  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div style={{ padding: 30 }}>
      {/* Back Button */}
      <button
        onClick={() => navigate("/admin/dashboard")} // Goes back to previous page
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

      <h2
        style={{
          fontSize: "24px",
          margin: 0,
          color: "#333",
          marginBottom: "10px",
        }}
      >
        🏷️ Manage Discounts
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", gap: "5px", marginTop: "10px" }}>
          {[
            {
              label: exportLoading.excel ? "Exporting..." : "Export to Excel",
              onClick: exportToExcel,
              disabled: discounts.length === 0 || exportLoading.excel,
            },
            {
              label: exportLoading.pdf ? "Exporting..." : "Export to PDF",
              onClick: exportToPDF,
              disabled: discounts.length === 0 || exportLoading.pdf,
            },
            {
              label: exportLoading.print ? "Preparing..." : "Print",
              onClick: printTable,
              disabled: discounts.length === 0 || exportLoading.print,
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

        <button
          onClick={() => navigate("/AddDiscount")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-base transition"
          style={{
            whiteSpace: "nowrap",
          }}
        >
          ➕ Add Discount
        </button>
      </div>

      {message.text && (
        <div
          style={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1050,
            maxWidth: 600,
            width: "calc(100% - 40px)",
            backgroundColor: message.type === "success" ? "#d1f7ea" : "#fddede",
            color: message.type === "success" ? "#0f5132" : "#842029",
            border:
              message.type === "success"
                ? "1px solid #badbcc"
                : "1px solid #f5c2c7",
            borderRadius: 4,
            padding: "12px 16px",
            fontSize: 16,
            fontWeight: 500,
            boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <svg
            width="20"
            height="20"
            fill="currentColor"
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
      )}

      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-5">
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="px-4 py-3 font-medium">#</th>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Value</th>
              <th className="px-4 py-3 font-medium">Promo Code</th>
              <th className="px-4 py-3 font-medium">Valid From</th>
              <th className="px-4 py-3 font-medium">Valid To</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {discounts.length > 0 ? (
              discounts.map((discount, index) => (
                <tr
                  key={discount.id}
                  className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{discount.id}</td>
                  <td className="px-4 py-3">{discount.discount_name}</td>
                  <td className="px-4 py-3">
                    {discount.discount_type === "percentage"
                      ? "Percentage"
                      : "Fixed"}
                  </td>
                  <td className="px-4 py-3">
                    {discount.discount_type === "percentage"
                      ? `${discount.discount_value}`
                      : `${discount.discount_value}`}
                  </td>
                  <td className="px-4 py-3">
                    {discount.promo_code ? (
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                        {discount.promo_code}
                      </span>
                    ) : (
                      "—"
                    )}
                  </td>
                  {/* <td className="px-4 py-3">
                    {discount.valid_from
                      ? new Date(discount.valid_from).toLocaleString()
                      : "—"}
                  </td>
                  <td className="px-4 py-3">
                    {discount.valid_to
                      ? new Date(discount.valid_to).toLocaleString()
                      : "—"}
                  </td> */}
                  <td className="px-4 py-3">
                    {formatDate(discount.valid_from)}
                  </td>
                  <td className="px-4 py-3">{formatDate(discount.valid_to)}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() =>
                        toggleActiveStatus(discount.id, discount.is_active)
                      }
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        discount.is_active
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {discount.is_active ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-3">
                      <button
                        onClick={() =>
                          navigate("/EditDiscount", {
                            state: { id: discount.id },
                          })
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(discount.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="10"
                  className="text-center px-4 py-5 text-gray-500"
                >
                  No discounts available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
        <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
          <path
            d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
            0 0 0-1.08.022L7.477 9.417 5.384 
            7.323a.75.75 0 0 0-1.06 
            1.06L6.97 11.03a.75.75 0 0 0 
            1.079-.02l3.992-4.99a.75.75 0 0 
            0-.01-1.05z"
          />
        </symbol>
        <symbol
          id="exclamation-triangle-fill"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path
            d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
            0L.165 13.233c-.457.778.091 
            1.767.98 1.767h13.713c.889 0 
            1.438-.99.98-1.767L8.982 
            1.566zM8 5c.535 0 .954.462.9.995l-.35 
            3.507a.552.552 0 0 1-1.1 
            0L7.1 5.995A.905.905 0 0 1 8 
            5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
          />
        </symbol>
      </svg>
    </div>
  );
}
