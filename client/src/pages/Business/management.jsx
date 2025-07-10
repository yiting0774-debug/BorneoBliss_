import React, { useEffect, useState, useRef, useCallback } from "react";
import axios from "axios";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useNavigate } from "react-router-dom";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const BusinessManagement = () => {
  const [accounts, setAccounts] = useState([]);
  const [editAccount, setEditAccount] = useState(null);
  const [formData, setFormData] = useState({
    user_id: "",
    company_name: "",
    business_reg_number: "",
    email: "",
    phone: "",
    account_manager: "",
  });
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: "", type: "" });
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false,
  });
  const tableRef = useRef(null);

  const fetchBusiness = useCallback(async () => {
    try {
      const response = await api.get("/business/management");
      setAccounts(response.data);
    } catch {
      setMessage({
        text: "Failed to fetch business accounts.",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBusiness();
  }, [fetchBusiness]);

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
    if (!accounts.length) {
      setMessage({ text: "No data to export", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, excel: true }));

    try {
      await loadScript(
        "https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js"
      );

      const worksheet = window.XLSX.utils.json_to_sheet(
        accounts.map((account, index) => ({
          "#": index + 1,
          "Company Name": account.company_name,
          "Business Reg. No.": account.business_reg_number,
          Phone: account.phone,
          Email: account.email,
          "Account Manager": account.account_manager || "-",
          "Edited by": account.admin_name || "-",
        }))
      );

      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Business Accounts"
      );
      window.XLSX.writeFile(workbook, "Business_Accounts.xlsx", {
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
    if (!accounts?.length) {
      setMessage({
        text: "No business account data to export",
        type: "error",
      });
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
        title: "Business Accounts",
        subject: "Business account records",
        author: "Your Application",
        keywords: "business, accounts, export",
      });

      const title = "Business Accounts";
      const headers = [
        "#",
        "Company Name",
        "Business Reg. No.",
        "Phone",
        "Email",
        "Account Manager",
        "Edited by",
      ];

      const data = accounts
        .map((account, index) => {
          try {
            return [
              index + 1,
              account.company_name || "-",
              account.business_reg_number || "-",
              account.phone || "-",
              account.email || "-",
              account.account_manager || "-",
              account.admin_name || "-",
            ];
          } catch (err) {
            console.error("Error processing account:", account, err);
            return Array(headers.length).fill("ERROR");
          }
        })
        .filter((row) => !row.includes("ERROR"));

      if (data.length === 0) {
        throw new Error("No valid data to export after processing");
      }

      doc.setFontSize(16);
      doc.text(title, 14, 15);
      doc.setFontSize(10);
      doc.text("Page 1", doc.internal.pageSize.width - 20, 15);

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
          1: { cellWidth: 35 },
          2: { cellWidth: 25 },
          3: { cellWidth: 20 },
          4: { cellWidth: 40 },
          5: { cellWidth: 25 },
          6: { cellWidth: 25 },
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
      doc.save(`Business_Accounts_${timestamp}.pdf`);

      setMessage({
        type: "success",
      });
    } catch (err) {
      console.error("PDF export error:", err);
      setMessage({
        text: `PDF export failed: ${err.message}`,
        type: "error",
      });
    } finally {
      setExportLoading((prev) => ({ ...prev, pdf: false }));
    }
  };

  const printTable = () => {
    if (!accounts.length) {
      setMessage({ text: "No data to print", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, print: true }));

    try {
      const printWindow = window.open("", "_blank");
      const title = "Business Accounts";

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
                  <th>Company Name</th>
                  <th>Business Reg. No.</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Account Manager</th>
                  <th>Edited by</th>
                </tr>
              </thead>
              <tbody>
                ${accounts
                  .map(
                    (account, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${account.company_name}</td>
                    <td>${account.business_reg_number}</td>
                    <td>${account.phone}</td>
                    <td>${account.email}</td>
                    <td>${account.account_manager || "-"}</td>
                    <td>${account.admin_name || "-"}</td>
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

  const handleEditClick = (acc) => {
    setEditAccount(acc);
    setFormData({
      user_id: acc.user_id,
      company_name: acc.company_name,
      business_reg_number: acc.business_reg_number,
      email: acc.email,
      phone: acc.phone,
      account_manager: acc.account_manager || "",
    });
    setMessage({ text: "", type: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDelete = (userId) => {
    if (
      window.confirm("Are you sure you want to delete this business account?")
    ) {
      setDeleteLoadingId(userId);

      api
        .delete(`/business/management/${userId}`)
        .then((response) => {
          setMessage({
            text:
              response.data.message ||
              "Business account was deleted successfully",
            type: "success",
          });
          setAccounts((prevAccounts) =>
            prevAccounts.filter((user) => user.user_id !== userId)
          );
        })
        .catch((error) => {
          console.error("Delete error:", error);
          setMessage({
            text:
              error.response?.data?.message ||
              "Failed to delete business account",
            type: "error",
          });
        })
        .finally(() => setDeleteLoadingId(null));
    }
  };

  const validateForm = () => {
    const { company_name, business_reg_number, email, phone, account_manager } =
      formData;
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const allowedDomains = ["gmail.com", "hotmail.com", "yahoo.com"];
    const emailDomain = trimmedEmail.split("@")[1]?.toLowerCase();
    const digits = phone?.replace(/^\+?60/, "").replace(/\D/g, "") || "";

    const newErrors = {};

    if (!company_name.trim())
      newErrors.company_name = "Company name is required.";
    if (!business_reg_number.trim())
      newErrors.business_reg_number =
        "Business registration number is required.";
    if (!account_manager.trim())
      newErrors.account_manager = "Account manager is required.";
    if (!trimmedEmail) {
      newErrors.email = "Email is required.";
    } else if (!emailPattern.test(trimmedEmail)) {
      newErrors.email = "Invalid email format.";
    } else if (!allowedDomains.includes(emailDomain)) {
      newErrors.email =
        "Only Gmail, Hotmail, or Yahoo email addresses are allowed.";
    }

    if (!phone) {
      newErrors.phone = "Phone number is required.";
    } else if (!digits || digits.length < 9 || digits.length > 10) {
      newErrors.phone = "Phone number must be between 10 and 11 digits.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const trimmedEmail = formData.email.trim();

    const isDuplicateCompany = accounts.some(
      (acc) =>
        acc.company_name.toLowerCase() ===
          formData.company_name.toLowerCase() &&
        acc.user_id !== formData.user_id
    );
    if (isDuplicateCompany) {
      setMessage({
        text: "This company name already exists. Please use a different one.",
        type: "error",
      });
      return;
    }

    const emailExists = accounts.some(
      (user) =>
        user.email.trim().toLowerCase() === trimmedEmail.toLowerCase() &&
        user.user_id !== formData.user_id
    );
    if (emailExists) {
      setErrors({
        email: "This email already exists. Please use another email.",
      });
      document.querySelector('[name="email"]')?.focus();
      return;
    }

    try {
      const res = await api.post("/business/management", formData);
      setMessage({
        text: res.data.message,
        type: res.data.success ? "success" : "error",
      });

      if (res.data.success) {
        await fetchBusiness();
        setEditAccount(null);
      }
    } catch {
      setMessage({ text: "Failed to update account.", type: "error" });
    }
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: "", type: "" }), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div style={{ padding: "30px", fontFamily: "Segoe UI, sans-serif" }}>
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

      <div style={{ marginBottom: "10px" }}>
        <h2 style={{ fontSize: "24px", margin: 0, color: "#333" }}>
          🏢 Business Account Management
        </h2>
      </div>
      <div
        style={{
          display: "flex",
          gap: "5px",
          marginBottom: "15px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={exportToExcel}
          style={{
            padding: "8px 16px",
            backgroundColor: "#2c3e50",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            transition: "background-color 0.2s",
            opacity:
              loading || accounts.length === 0 || exportLoading.excel ? 0.7 : 1,
            pointerEvents:
              loading || accounts.length === 0 || exportLoading.excel
                ? "none"
                : "auto",
          }}
        >
          {exportLoading.excel ? "Exporting..." : "Export to Excel"}
        </button>

        <button
          onClick={exportToPDF}
          style={{
            padding: "8px 16px",
            backgroundColor: "#2c3e50",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            transition: "background-color 0.2s",
            opacity:
              loading || accounts.length === 0 || exportLoading.pdf ? 0.7 : 1,
            pointerEvents:
              loading || accounts.length === 0 || exportLoading.pdf
                ? "none"
                : "auto",
          }}
        >
          {exportLoading.pdf ? "Exporting..." : "Export to PDF"}
        </button>

        <button
          onClick={printTable}
          style={{
            padding: "8px 16px",
            backgroundColor: "#2c3e50",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            transition: "background-color 0.2s",
            opacity:
              loading || accounts.length === 0 || exportLoading.print ? 0.7 : 1,
            pointerEvents:
              loading || accounts.length === 0 || exportLoading.print
                ? "none"
                : "auto",
          }}
        >
          {exportLoading.print ? "Preparing..." : "Print"}
        </button>
      </div>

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
              display: "flex",
              alignItems: "center",
              gap: "10px",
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
            }}
          >
            <svg width="20" height="20" role="img" aria-label="icon">
              <use
                xlinkHref={`#${
                  message.type === "success"
                    ? "check-circle-fill"
                    : "exclamation-triangle-fill"
                }`}
              />
            </svg>
            <span>{message.text}</span>
          </div>
        </div>
      )}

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

      <div
        className="overflow-x-auto shadow-md rounded-lg bg-white"
        ref={tableRef}
      >
        <table className="w-full text-sm text-left">
          <thead className="bg-blue-800 text-white">
            <tr>
              {[
                "#",
                "Company Name",
                "Business Reg. No.",
                "Phone",
                "Email",
                "Account Manager",
                "Edited by",
                "Action",
              ].map((col, i) => (
                <th key={i} className="px-4 py-3 font-medium">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8" className="text-center px-4 py-5 text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : accounts.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center px-4 py-5 text-gray-500">
                  No accounts found.
                </td>
              </tr>
            ) : (
              accounts.map((acc, index) => (
                <tr
                  key={acc.user_id}
                  className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{acc.company_name}</td>
                  <td className="px-4 py-3">{acc.business_reg_number}</td>
                  <td className="px-4 py-3">{acc.phone}</td>
                  <td className="px-4 py-3">{acc.email}</td>
                  <td className="px-4 py-3">{acc.account_manager || "-"}</td>
                  <td className="px-4 py-3">{acc.admin_name || "-"}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleEditClick(acc)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition mr-2 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(acc.user_id)}
                      disabled={deleteLoadingId === acc.user_id}
                      className={`px-3 py-1.5 rounded-md text-white transition ${
                        deleteLoadingId === acc.user_id
                          ? "bg-gray-400 cursor-not-allowed"
                          : "bg-red-600 hover:bg-red-700 cursor-pointer"
                      }`}
                    >
                      {deleteLoadingId === acc.user_id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editAccount && (
        <div
          onClick={(e) => e.target.id === "overlay" && setEditAccount(null)}
          id="overlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "24px",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              maxWidth: "500px",
              width: "100%",
              position: "relative",
            }}
          >
            <button
              onClick={() => setEditAccount(null)}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                background: "none",
                border: "none",
                fontSize: 22,
                color: "#888",
                cursor: "pointer",
              }}
              title="Close"
            >
              &times;
            </button>

            <h3
              style={{
                fontSize: "22px",
                fontWeight: "600",
                textAlign: "center",
                marginBottom: "16px",
              }}
            >
              ➡️ Edit Business Account
            </h3>
            <form onSubmit={handleSubmit}>
              <input type="hidden" name="user_id" value={formData.user_id} />

              <label
                style={{
                  display: "block",
                  marginBottom: "4px",
                  fontWeight: "500",
                }}
              >
                Company Name:
              </label>
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "8px",
                  margin: "0 0 16px 0",
                  borderRadius: "5px",
                  border: errors.company_name
                    ? "1px solid red"
                    : "1px solid #ccc",
                }}
              />
              {errors.company_name && (
                <div
                  style={{
                    color: "red",
                    fontSize: "13px",
                    marginTop: "-14px",
                    marginBottom: "12px",
                  }}
                >
                  {errors.company_name}
                </div>
              )}

              <label
                style={{
                  display: "block",
                  marginBottom: "4px",
                  fontWeight: "500",
                }}
              >
                Business Registration Number:
              </label>
              <input
                type="text"
                name="business_reg_number"
                value={formData.business_reg_number}
                onChange={(e) => {
                  const onlyDigits = e.target.value.replace(/\D/g, "");
                  setFormData((prev) => ({
                    ...prev,
                    business_reg_number: onlyDigits,
                  }));
                }}
                required
                style={{
                  width: "100%",
                  padding: "8px",
                  margin: "0 0 16px 0",
                  borderRadius: "5px",
                  border: errors.business_reg_number
                    ? "1px solid red"
                    : "1px solid #ccc",
                }}
              />
              {errors.business_reg_number && (
                <div
                  style={{
                    color: "red",
                    fontSize: "13px",
                    marginTop: "-14px",
                    marginBottom: "12px",
                  }}
                >
                  {errors.business_reg_number}
                </div>
              )}

              <div style={{ marginBottom: "16px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "4px",
                    fontWeight: "500",
                  }}
                >
                  Phone:
                </label>
                <PhoneInput
                  id="phone"
                  name="phone"
                  international
                  defaultCountry="MY"
                  value={formData.phone}
                  onChange={(value) => {
                    const digits = value
                      ?.replace(/^\+?60/, "")
                      .replace(/\D/g, "");
                    setFormData((prev) => ({ ...prev, phone: value }));

                    if (!digits || digits.length < 9 || digits.length > 10) {
                      setErrors((prev) => ({
                        ...prev,
                        phone: "Phone number must be between 10 and 11 digits.",
                      }));
                    } else {
                      setErrors((prev) => ({ ...prev, phone: "" }));
                    }
                  }}
                  onKeyDown={(e) => {
                    const isDigit = /^[0-9]$/.test(e.key);
                    const selection = window.getSelection().toString();
                    const digits =
                      formData.phone
                        ?.replace(/^\+?60/, "")
                        .replace(/\D/g, "") || "";

                    if (isDigit && digits.length >= 10 && !selection) {
                      e.preventDefault();
                    }
                  }}
                  onPaste={(e) => {
                    const pasted = e.clipboardData.getData("text");
                    const digits = pasted
                      .replace(/^\+?60/, "")
                      .replace(/\D/g, "");
                    if (digits.length > 10) {
                      e.preventDefault();
                    }
                  }}
                  required
                  style={{
                    width: "100%",
                    padding: "8px",
                    borderRadius: "5px",
                    border: errors.phone ? "1px solid red" : "1px solid #ccc",
                  }}
                />
                {errors.phone && (
                  <div
                    style={{
                      color: "red",
                      fontSize: "13px",
                      marginTop: "4px",
                      marginBottom: "4px",
                    }}
                  >
                    {errors.phone}
                  </div>
                )}
              </div>

              <label
                style={{
                  display: "block",
                  marginBottom: "4px",
                  fontWeight: "500",
                }}
              >
                Email:
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => {
                  const value = e.target.value;
                  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                  const allowedDomains = [
                    "gmail.com",
                    "hotmail.com",
                    "yahoo.com",
                  ];
                  const domain = value.split("@")[1]?.toLowerCase();

                  setFormData((prev) => ({ ...prev, email: value }));

                  if (!emailRegex.test(value)) {
                    setErrors((prev) => ({
                      ...prev,
                      email: "Invalid email format.",
                    }));
                  } else if (!allowedDomains.includes(domain)) {
                    setErrors((prev) => ({
                      ...prev,
                      email:
                        "Only Gmail, Hotmail, or Yahoo emails are allowed.",
                    }));
                  } else {
                    setErrors((prev) => ({ ...prev, email: "" }));
                  }
                }}
                required
                autoComplete="off"
                style={{
                  width: "100%",
                  padding: "8px",
                  margin: "0 0 16px 0",
                  borderRadius: "5px",
                  border: errors.email ? "1px solid red" : "1px solid #ccc",
                }}
              />
              {errors.email && (
                <div
                  style={{
                    color: "red",
                    fontSize: "13px",
                    marginTop: "-14px",
                    marginBottom: "12px",
                  }}
                >
                  {errors.email}
                </div>
              )}

              <label
                style={{
                  display: "block",
                  marginBottom: "4px",
                  fontWeight: "500",
                }}
              >
                Account Manager:
              </label>
              <input
                type="text"
                name="account_manager"
                value={formData.account_manager}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "8px",
                  margin: "0 0 16px 0",
                  borderRadius: "5px",
                  border: errors.account_manager
                    ? "1px solid red"
                    : "1px solid #ccc",
                }}
              />
              {errors.account_manager && (
                <div
                  style={{
                    color: "red",
                    fontSize: "13px",
                    marginTop: "-14px",
                    marginBottom: "12px",
                  }}
                >
                  {errors.account_manager}
                </div>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                  marginTop: "20px",
                }}
              >
                <button
                  type="button"
                  onClick={() => setEditAccount(null)}
                  style={{
                    padding: "10px 16px",
                    backgroundColor: "#6c757d",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    minWidth: "100px",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "10px 16px",
                    backgroundColor: "#28a745",
                    color: "#fff",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    minWidth: "100px",
                  }}
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessManagement;
