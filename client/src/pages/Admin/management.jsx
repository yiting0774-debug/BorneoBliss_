import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import axios from "axios";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import {
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const AdminManage = () => {
  const { t } = useTranslation();
  const [admins, setAdmins] = useState([]);
  const [editAdmin, setEditAdmin] = useState(null);
  const [formData, setFormData] = useState({
    admin_id: "",
    name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [newAdminForm, setNewAdminForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [exportLoading, setExportLoading] = useState({
    excel: false,
    pdf: false,
    print: false,
  });
  // const tableRef = useRef(null);

  // Helper function to load scripts dynamically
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

  // Format date helper function
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Export to Excel function
  const exportToExcel = async () => {
    if (!admins?.length) {
      setMessage({ text: "No admin data to export", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, excel: true }));

    try {
      await loadScript(
        "https://cdn.sheetjs.com/xlsx-0.18.5/package/dist/xlsx.full.min.js"
      );

      const excelData = admins.map((admin, index) => ({
        "#": index + 1,
        ID: admin.admin_id || "-",
        Name: admin.name || "-",
        Phone: admin.phone || "-",
        Email: admin.email || "-",
        "Created At": admin.created_at ? formatDate(admin.created_at) : "-",
      }));

      const worksheet = window.XLSX.utils.json_to_sheet(excelData);
      const workbook = window.XLSX.utils.book_new();
      window.XLSX.utils.book_append_sheet(workbook, worksheet, "Admins");

      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      window.XLSX.writeFile(workbook, `Admin_Records_${timestamp}.xlsx`);

      setMessage({
        text: "Exported to Excel successfully!",
        type: "success",
      });
    } catch (err) {
      setMessage({
        text: `Excel export failed: ${err.message}`,
        type: "error",
      });
    } finally {
      setExportLoading((prev) => ({ ...prev, excel: false }));
    }
  };

  // Export to PDF function
  const exportToPDF = async () => {
    if (!admins?.length) {
      setMessage({ text: "No admin data to export", type: "error" });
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
      const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
      });

      const headers = ["#", "ID", "Name", "Phone", "Email", "Created At"];
      const data = admins.map((admin, index) => [
        index + 1,
        admin.admin_id || "-",
        admin.name || "-",
        admin.phone || "-",
        admin.email || "-",
        admin.created_at ? formatDate(admin.created_at) : "-",
      ]);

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
      });

      const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
      doc.save(`Admin_Records_${timestamp}.pdf`);

      setMessage({
        text: "Exported to PDF successfully!",
        type: "success",
      });
    } catch (err) {
      setMessage({
        text: `PDF export failed: ${err.message}`,
        type: "error",
      });
    } finally {
      setExportLoading((prev) => ({ ...prev, pdf: false }));
    }
  };

  // Print function
  const printTable = () => {
    if (!admins.length) {
      setMessage({ text: "No data to print", type: "error" });
      return;
    }

    setExportLoading((prev) => ({ ...prev, print: true }));

    try {
      const printWindow = window.open("", "_blank");
      const title = "Admin Records";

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
                body { margin: 0; }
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
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Created At</th>
                </tr>
              </thead>
              <tbody>
                ${admins
                  .map(
                    (admin, index) => `
                  <tr>
                    <td>${index + 1}</td>
                    <td>${admin.admin_id}</td>
                    <td>${admin.name}</td>
                    <td>${admin.phone}</td>
                    <td>${admin.email}</td>
                    <td>${formatDate(admin.created_at)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
            <script>
              window.onload = function() {
                setTimeout(() => {
                  window.print();
                  window.close();
                }, 300);
              };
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

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = () => {
    api
      .get("/admin/management")
      .then((res) => setAdmins(res.data))
      .catch(() =>
        setMessage({ text: "Failed to fetch admins", type: "error" })
      );
  };

  const handleEditClick = (admin) => {
    setEditAdmin(admin);
    setFormData({
      admin_id: admin.admin_id,
      name: admin.name,
      phone: admin.phone,
      email: admin.email,
    });
    setErrors({});
    setMessage({ text: "", type: "" });
  };

  const handleDeleteClick = (adminId) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      api
        .delete(`/admin_management/${adminId}`)
        .then((res) => {
          setMessage({
            text: res.data.message,
            type: res.data.success ? "success" : "error",
          });
          if (res.data.success) {
            setAdmins((prev) =>
              prev.filter((admin) => admin.admin_id !== adminId)
            );
          }
        })
        .catch(() =>
          setMessage({ text: "Failed to delete admin.", type: "error" })
        );
    }
  };

  const handlePhoneChange = (value) => {
    setFormData((prev) => ({ ...prev, phone: value }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleBlur = (e) => {
    if (e.target.name === "email") {
      const { validity, value } = e.target;
      if (validity.valueMissing) {
        e.target.setCustomValidity("Please enter your email.");
      } else if (validity.typeMismatch) {
        e.target.setCustomValidity(
          `Please include an '@'. '${value}' is missing one.`
        );
      } else {
        e.target.setCustomValidity("");
      }
    }
  };

  const validateEmail = (email) => {
    const emailRegex =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|my|co\.uk|edu|gov)$/i;
    const allowedDomains = ["gmail.com", "hotmail.com", "yahoo.com"];
    const emailDomain = email.split("@")[1]?.toLowerCase();

    if (!email) return "Email is required.";
    if (!emailRegex.test(email)) return "Invalid email format.";
    if (!allowedDomains.includes(emailDomain))
      return "Only Gmail, Hotmail, or Yahoo emails are allowed.";
    return "";
  };

  const validatePhone = (phone) => {
    const digits = phone?.replace(/^\+?60/, "").replace(/\D/g, "") || "";
    if (digits.length < 9 || digits.length > 10) {
      return "Phone number must be between 10-11 digits including country code";
    }
    return "";
  };

  const checkDuplicateEmail = (email, currentAdminId = null, admins) => {
    return admins.some(
      (admin) =>
        admin.email.toLowerCase() === email.toLowerCase() &&
        admin.admin_id !== currentAdminId
    );
  };

  const checkDuplicateName = (name, currentAdminId = null, admins) => {
    return admins.some(
      (admin) =>
        admin.name.toLowerCase() === name.toLowerCase() &&
        admin.admin_id !== currentAdminId
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    const trimmedEmail = formData.email.trim();
    const trimmedName = formData.name.trim();

    if (!trimmedName) newErrors.name = "Name is required.";
    if (!formData.phone) newErrors.phone = "Phone is required.";
    if (!trimmedEmail) newErrors.email = "Email is required.";

    if (checkDuplicateName(trimmedName, formData.admin_id, admins)) {
      newErrors.name = "Name already exists. Please use a different one.";
    }

    if (checkDuplicateEmail(trimmedEmail, formData.admin_id, admins)) {
      setMessage({
        text: "This email already exists. Please use a different one.",
        type: "error",
      });
      newErrors.email = "Email already exists. Please use a different one.";
    }

    const emailError = validateEmail(trimmedEmail);
    if (emailError && !newErrors.email) newErrors.email = emailError;

    const phoneError = validatePhone(formData.phone);
    if (phoneError && !newErrors.phone) newErrors.phone = phoneError;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    api
      .post("/admin_management", formData)
      .then((res) => {
        setMessage({
          text: res.data.message,
          type: res.data.success ? "success" : "error",
        });
        if (res.data.success) {
          setAdmins((prev) =>
            prev.map((a) =>
              a.admin_id === formData.admin_id ? { ...a, ...formData } : a
            )
          );
          setEditAdmin(null);
        }
      })
      .catch(() =>
        setMessage({
          text: "Failed to update admin.",
          type: "error",
        })
      )
      .finally(() => setLoading(false));
  };

  const handleNewAdminSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    const trimmedEmail = newAdminForm.email.trim();
    const trimmedName = newAdminForm.name.trim();

    if (!trimmedName) newErrors.name = "Name is required.";
    if (!trimmedEmail) newErrors.email = "Email is required.";
    if (!newAdminForm.phone) newErrors.phone = "Phone is required.";
    if (newAdminForm.password.length < 8)
      newErrors.password = "Password must be at least 8 characters.";
    if (newAdminForm.password !== newAdminForm.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (checkDuplicateName(trimmedName, null, admins)) {
      newErrors.name = "Name already exists.";
    }

    if (checkDuplicateEmail(trimmedEmail, null, admins)) {
      setMessage({
        text: "This email already exists. Please use a different one.",
        type: "error",
      });
      newErrors.email = "Email already exists.";
    }

    const emailError = validateEmail(trimmedEmail);
    if (emailError && !newErrors.email) newErrors.email = emailError;

    const phoneError = validatePhone(newAdminForm.phone);
    if (phoneError && !newErrors.phone) newErrors.phone = phoneError;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    api
      .post("/admin/registration", {
        admin_name: newAdminForm.name,
        admin_phone: newAdminForm.phone,
        admin_email: newAdminForm.email,
        admin_password: newAdminForm.password,
      })
      .then((res) => {
        if (res.data.success) {
          // Now properly checking success flag
          fetchAdmins();
          setShowPopup(false);
          setNewAdminForm({
            name: "",
            phone: "",
            email: "",
            password: "",
            confirmPassword: "",
          });
          setErrors({});
          setMessage({
            text: res.data.message,
            type: "success", // Will now show green
          });
        } else {
          setMessage({
            text: res.data.message || "Failed to create admin",
            type: "error",
          });
        }
      })
      .catch((err) => {
        setMessage({
          text: err.response?.data?.message || "Failed to create admin",
          type: "error",
        });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: "", type: "" });
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [message.text]);

  // Styles
  const inputStyle = {
    width: "100%",
    padding: 8,
    borderRadius: 4,
    margin: "8px 0 10px",
    border: "1px solid #ccc",
    height: "40px",
    boxSizing: "border-box",
  };
  const buttonStyle = {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "8px 16px",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
    fontSize: "14px",
  };
  const saveBtnStyle = {
    ...buttonStyle,
    backgroundColor: "#2565AE",
    ":disabled": {
      backgroundColor: "#cccccc",
      cursor: "not-allowed",
    },
  };
  const cancelBtnStyle = {
    ...buttonStyle,
    backgroundColor: "#6c757d",
  };
  const errorStyle = {
    color: "red",
    fontSize: 14,
    marginTop: "-8px",
    marginBottom: "10px",
  };

  return (
    <div style={{ padding: "30px" }}>
      {/* New Back Button Row - Added above your title */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "15px",
        }}
      >
        <button
          onClick={() => window.history.back()}
          style={{
            background: "#f0f0f0",
            border: "1px solid #ddd",
            cursor: "pointer",
            fontSize: "14px",
            display: "flex",
            alignItems: "center",
            color: "#333",
            padding: "8px 12px",
            borderRadius: "5px",
            minWidth: "80px",
            transition: "all 0.2s ease",
            ":hover": {
              backgroundColor: "#e0e0e0",
            },
          }}
        >
          <span style={{ marginRight: "5px" }}>←</span>
          {/* {t("general.back")} */}
          {t("back")}
        </button>
      </div>

      {/* Your existing title - unchanged */}
      <h2
        style={{
          fontSize: "24px",
          color: "#333",
          margin: 0,
          marginBottom: "20px",
        }}
      >
        👥 {t("admin.manage_admins")}
      </h2>

      {/* Your existing message alert - unchanged */}
      {message.text && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 50,
            maxWidth: "600px",
            width: "calc(100% - 40px)",
            padding: "12px 16px",
            borderRadius: "4px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            fontWeight: 500,
            fontSize: "16px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: message.type === "success" ? "#d1e7dd" : "#f8d7da",
            color: message.type === "success" ? "#0f5132" : "#842029",
            border: `1px solid ${
              message.type === "success" ? "#badbcc" : "#f5c2c7"
            }`,
          }}
        >
          {message.type === "success" ? (
            <FaCheckCircle />
          ) : (
            <FaExclamationTriangle />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Your existing button group - completely unchanged */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <div style={{ display: "flex", gap: "5px" }}>
          {[
            {
              label: exportLoading.excel
                ? t("admin.exporting")
                : t("admin.export_excel"),
              onClick: exportToExcel,
              loading: exportLoading.excel,
              disabled: admins.length === 0 || exportLoading.excel,
              type: "excel",
            },
            {
              label: exportLoading.pdf
                ? t("admin.exporting")
                : t("admin.export_pdf"),
              onClick: exportToPDF,
              loading: exportLoading.pdf,
              disabled: admins.length === 0 || exportLoading.pdf,
              type: "pdf",
            },
            {
              label: exportLoading.print
                ? t("admin.preparing")
                : t("admin.print"),
              onClick: printTable,
              loading: exportLoading.print,
              disabled: admins.length === 0 || exportLoading.print,
              type: "print",
            },
          ].map((btn, idx) => (
            <button
              key={idx}
              onClick={btn.onClick}
              disabled={btn.disabled}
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
          onClick={() => setShowPopup(true)}
          style={{
            backgroundColor: "#2565AE",
            color: "#fff",
            padding: "8px 16px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            height: "fit-content",
            whiteSpace: "nowrap",
          }}
        >
          ➕ {t("admin.add_admin")}
        </button>
      </div>

      {/* Admin Table */}
      <div className="overflow-x-auto shadow-md rounded-lg bg-white mt-4">
        <table className="w-full text-sm text-left table-auto">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="px-4 py-3 font-medium">#</th>
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin, index) => (
              <tr
                key={admin.admin_id}
                className="odd:bg-white even:bg-sky-50 hover:bg-blue-50 transition"
              >
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{admin.admin_id}</td>
                <td className="px-4 py-3">{admin.name}</td>
                <td className="px-4 py-3">{admin.phone}</td>
                <td className="px-4 py-3">{admin.email}</td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleEditClick(admin)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md transition mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteClick(admin.admin_id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Admin Modal */}
      {editAdmin && (
        <div
          onClick={(e) => e.target.id === "overlay" && setEditAdmin(null)}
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
              backgroundColor: "#fff",
              padding: 24,
              borderRadius: 8,
              maxWidth: 500,
              width: "100%",
              position: "relative",
            }}
          >
            <button
              onClick={() => setEditAdmin(null)}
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

            <form onSubmit={handleSubmit}>
              <h3
                style={{
                  fontSize: "22px",
                  fontWeight: "600",
                  textAlign: "center",
                  marginBottom: "16px",
                }}
              >
                {t("admin.edit_admin", { name: editAdmin.name })}
              </h3>

              <div style={{ marginBottom: "12px" }}>
                <label>{t("admin.name")}:</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                />
                {errors.name && <div style={errorStyle}>{errors.name}</div>}
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Phone:</label>
                <PhoneInput
                  international
                  defaultCountry="MY"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  onKeyDown={(e) => {
                    const digits =
                      formData.phone
                        ?.replace(/^\+?60/, "")
                        .replace(/\D/g, "") || "";
                    const isDigit = /^[0-9]$/.test(e.key);
                    const selection = window.getSelection().toString();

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
                  style={{ ...inputStyle, padding: "8px" }}
                />
                {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Email:</label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  style={inputStyle}
                />
                {errors.email && <div style={errorStyle}>{errors.email}</div>}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                  marginTop: 20,
                }}
              >
                <button
                  type="button"
                  onClick={() => setEditAdmin(null)}
                  style={cancelBtnStyle}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button type="submit" disabled={loading} style={saveBtnStyle}>
                  {loading ? t("admin.saving") : t("admin.save")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add New Admin Modal */}
      {showPopup && (
        <div
          onClick={(e) => e.target.id === "overlay" && setShowPopup(false)}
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
              backgroundColor: "#fff",
              padding: 24,
              borderRadius: 8,
              maxWidth: 500,
              width: "100%",
              position: "relative",
            }}
          >
            <button
              onClick={() => setShowPopup(false)}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                background: "none",
                border: "none",
                fontSize: 22,
                color: "#888",
                cursor: "pointer",
                zIndex: 10002, // Higher than message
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
                position: "relative",
                zIndex: 1,
              }}
            >
              {t("admin.add_admin")}
            </h3>

            <form
              onSubmit={handleNewAdminSubmit}
              style={{ position: "relative", zIndex: 1 }}
            >
              <div style={{ marginBottom: "12px" }}>
                <label>{t("admin.admin_name")}:</label>
                <input
                  type="text"
                  name="name"
                  value={newAdminForm.name}
                  onChange={(e) => {
                    setNewAdminForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }));
                    setErrors((prev) => ({ ...prev, name: "" }));
                  }}
                  required
                  style={inputStyle}
                />
                {errors.name && <div style={errorStyle}>{errors.name}</div>}
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>{t("admin.phone")}:</label>
                <PhoneInput
                  international
                  defaultCountry="MY"
                  value={newAdminForm.phone}
                  onChange={(value) => {
                    const digits =
                      value?.replace(/^\+?60/, "").replace(/\D/g, "") || "";
                    if (digits.length <= 10) {
                      setNewAdminForm((prev) => ({ ...prev, phone: value }));
                    }
                  }}
                  onKeyDown={(e) => {
                    const digits =
                      newAdminForm.phone
                        ?.replace(/^\+?60/, "")
                        .replace(/\D/g, "") || "";
                    const isDigit = /^[0-9]$/.test(e.key);
                    const selection = window.getSelection().toString();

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
                  style={{ ...inputStyle, padding: "8px" }}
                />
                {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>{t("admin.email")}:</label>
                <input
                  type="email"
                  name="email"
                  value={newAdminForm.email}
                  onChange={(e) => {
                    setNewAdminForm((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }));
                    setErrors((prev) => ({ ...prev, email: "" }));
                  }}
                  required
                  autoComplete="off"
                  style={inputStyle}
                />
                {errors.email && <div style={errorStyle}>{errors.email}</div>}
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>{t("admin.password")}:</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={newAdminForm.password}
                    onChange={(e) => {
                      setNewAdminForm((prev) => ({
                        ...prev,
                        password: e.target.value,
                      }));
                      setErrors((prev) => ({ ...prev, password: "" }));
                    }}
                    required
                    minLength={8}
                    style={inputStyle}
                  />
                  <span
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#555",
                    }}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {errors.password && (
                  <div style={errorStyle}>{errors.password}</div>
                )}
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>{t("admin.confirmation_password")}:</label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={newAdminForm.confirmPassword}
                    onChange={(e) => {
                      setNewAdminForm((prev) => ({
                        ...prev,
                        confirmPassword: e.target.value,
                      }));
                      setErrors((prev) => ({ ...prev, confirmPassword: "" }));
                    }}
                    required
                    style={inputStyle}
                  />
                  <span
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#555",
                    }}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {errors.confirmPassword && (
                  <div style={errorStyle}>{errors.confirmPassword}</div>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                  marginTop: 20,
                }}
              >
                <button
                  type="button"
                  onClick={() => setShowPopup(false)}
                  style={cancelBtnStyle}
                  disabled={loading}
                >
                  {loading ? t("admin.close") : t("admin.cancel")}
                </button>
                <button type="submit" style={saveBtnStyle} disabled={loading}>
                  {loading ? t("admin.creating") : t("admin.register")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminManage;
