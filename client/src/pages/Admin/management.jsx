import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const AdminManage = () => {
  const [admins, setAdmins] = useState([]);
  const [editAdmin, setEditAdmin] = useState(null);
  const [formData, setFormData] = useState({ admin_id: '', name: '', phone: '', email: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [newAdminForm, setNewAdminForm] = useState({
    name: "", phone: "", email: "", password: "", confirmPassword: ""
  });
  const [confirmError, setConfirmError] = useState("");

  const navigate = useNavigate();

  useEffect(() => { fetchAdmins(); }, []);

  const fetchAdmins = () => {
    api.get("/admin/management")
      .then(res => setAdmins(res.data))
      .catch(() => setMessage({ text: "Failed to fetch admins", type: "error" }));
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
    setMessage({ text: '', type: '' });
  };

  const handleDeleteClick = (adminId) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      api.delete(`/admin_management/${adminId}`)
        .then(res => {
          setMessage({ text: res.data.message, type: res.data.success ? "success" : "error" });
          if (res.data.success) {
            setAdmins(prev => prev.filter(admin => admin.admin_id !== adminId));
          }
        })
        .catch(() => setMessage({ text: "Failed to delete admin.", type: "error" }));
    }
  };
    const handlePhoneChange = (value) => {
  setFormData(prev => ({ ...prev, phone: value }));
};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleBlur = (e) => {
    if (e.target.name === "email") {
      const { validity, value } = e.target;
      if (validity.valueMissing) {
        e.target.setCustomValidity("Please enter your email.");
      } else if (validity.typeMismatch) {
        e.target.setCustomValidity(`Please include an '@'. '${value}' is missing one.`);
      } else {
        e.target.setCustomValidity("");
      }
    }
  };

const handleSubmit = (e) => {
  e.preventDefault();
  const newErrors = {};

  if (!formData.name.trim()) newErrors.name = "Name is required.";
  if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
  if (!formData.email.trim()) newErrors.email = "Email is required.";

  // Check for duplicate name
  const nameExists = admins.some(
    admin =>
      admin.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
      admin.admin_id !== formData.admin_id
  );
  if (nameExists) {
    newErrors.name = "Name already exists. Please enter a different name.";
  }

  // Check for duplicate email
  const emailExists = admins.some(
    admin =>
      admin.email.trim().toLowerCase() === formData.email.trim().toLowerCase() &&
      admin.admin_id !== formData.admin_id
  );
  if (emailExists) {
    newErrors.email = "Email already exists. Please enter a different email.";
  }

  const email = formData.email.trim();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|my|co\.uk|edu|gov)$/i;
  const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
  const emailDomain = email.split('@')[1]?.toLowerCase();

  // Validate email format
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address using Gmail, Hotmail, or Yahoo (e.g., name@gmail.com).");
    return;
  }

  // Validate domain
  if (!allowedDomains.includes(emailDomain)) {
    alert("Only Gmail, Hotmail, or Yahoo email addresses are allowed.");
    return;
  }

  const digits = formData.phone.replace(/^\+?60/, '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 11) {
    newErrors.phone = "Phone number must be between 10 and 11 digits.";
  }

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return; 
  }

  setLoading(true);
  api.post("/admin_management", formData)
    .then(res => {
      setMessage({ text: res.data.message, type: res.data.success ? "success" : "error" });
      if (res.data.success) {
        setAdmins(prev => prev.map(a => a.admin_id === formData.admin_id ? { ...a, ...formData } : a));
        setEditAdmin(null);
      }
    })
    .catch(() => setMessage({ text: "Failed to update admin.", type: "error" }))
    .finally(() => setLoading(false));
};

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);
const handleNewAdminSubmit = (e) => {
  e.preventDefault();

  let newErrors = {};

  // Phone length check
  const digits = newAdminForm.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
  if (digits.length < 10 || digits.length > 11) {
    newErrors.phone = "Phone number must be between 10 and 11 digits.";
  }

  if (!newAdminForm.name.trim()) {
    newErrors.name = "Name is required.";
  }

  if (!newAdminForm.email.trim()) {
    newErrors.email = "Email is required.";
  }

  if (newAdminForm.password.length < 8) {
    newErrors.password = "Password must be at least 8 characters.";
  }

  if (newAdminForm.password !== newAdminForm.confirmPassword) {
    newErrors.confirmPassword = "Passwords do not match.";
  }

  // Check for duplicate email or name
  const duplicate = admins.find(
    a =>
      a.email.trim().toLowerCase() === newAdminForm.email.trim().toLowerCase() ||
      a.name.trim().toLowerCase() === newAdminForm.name.trim().toLowerCase()
  );

  if (duplicate) {
    if (duplicate.email.trim().toLowerCase() === newAdminForm.email.trim().toLowerCase()) {
      newErrors.email = "This email already exists. Please enter a new one.";
    }
    if (duplicate.name.trim().toLowerCase() === newAdminForm.name.trim().toLowerCase()) {
      newErrors.name = "This name already exists. Please enter a new one.";
    }
  }

  // If any errors, stop here and show them
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  // If no errors, proceed
  setErrors({});
  setConfirmError("");

  api.post("/admin/registration", {
    admin_name: newAdminForm.name,
    admin_phone: newAdminForm.phone,
    admin_email: newAdminForm.email,
    admin_password: newAdminForm.password
  }).then(res => {
    if (res.data.success) {
      fetchAdmins();
      setShowPopup(false);
      setMessage({ text: "Admin created successfully", type: "success" });

      // Reset the form
      setNewAdminForm({ name: "", phone: "", email: "", password: "", confirmPassword: "" });
      setErrors({});
    } else {
      setMessage({ text: res.data.message || "Failed to create admin.", type: "error" });
    }
  }).catch(() => {
    setMessage({ text: "Failed to create admin.", type: "error" });
  });
};

  return (
    <div style={{ padding: 30 }}>
      <h2>👥 Manage Admins</h2>

      <button
        onClick={() => setShowPopup(true)}
        style={{
          marginBottom: 20,
          padding: '8px 16px',
          backgroundColor: '#2565AE',
          color: 'white',
          border: 'none',
          borderRadius: 5,
          cursor: 'pointer',
          fontSize: 16
        }}
      >
        ➕ Add new admin
      </button>

      {message.text && (
        <div className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 max-w-xl w-[calc(100%-40px)]
          px-4 py-3 rounded-md shadow-lg font-medium text-base flex items-center gap-2
          ${message.type === "success"
            ? "bg-green-100 text-green-900 border border-green-300"
            : "bg-red-100 text-red-900 border border-red-300"
          }`}
        >
          <svg className="w-5 h-5" fill="currentColor" aria-hidden="true">
            <use xlinkHref={message.type === "success" ? "#check-circle-fill" : "#exclamation-triangle-fill"} />
          </svg>
          <span>{message.text}</span>
        </div>
      )}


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

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 20 }}>
        <thead>
          <tr style={{ backgroundColor: '#2565AE', color: '#fff' }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Name</th>
            <th style={thStyle}>Phone</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {admins.map(admin => (
            <tr key={admin.admin_id} style={{ backgroundColor: '#f4fbff' }}>
              <td style={tdStyle}>{admin.admin_id}</td>
              <td style={tdStyle}>{admin.name}</td>
              <td style={tdStyle}>{admin.phone}</td>
              <td style={tdStyle}>{admin.email}</td>
              <td style={tdStyle}>
                <button onClick={() => handleEditClick(admin)} style={buttonStyle}>Edit</button>
                <button onClick={() => handleDeleteClick(admin.admin_id)} style={{ ...buttonStyle, backgroundColor: '#dc3545', marginLeft: 10 }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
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
      zIndex: 9999
    }}
  >
    <div
      style={{
        backgroundColor: "#fff",
        padding: 24,
        borderRadius: 8,
        maxWidth: 500,
        width: "100%",
        position: "relative"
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
          cursor: "pointer"
        }}
        title="Close"
      >
        &times;
      </button>

      <form onSubmit={handleSubmit}>
        <h3>Edit Admin: {editAdmin.name}</h3>

        <label>Name:</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        {errors.name && <div style={errorStyle}>{errors.name}</div>}

        <label>Phone:</label>
        <PhoneInput
          id="phone"
          name="phone"
          international
          defaultCountry="MY"
          value={formData.phone}
          onChange={(value) => {
            const digits = value?.replace(/^\+?60/, '').replace(/\D/g, '');
            setFormData(prev => ({ ...prev, phone: value }));

            if (digits.length < 9 || digits.length > 10) {
              setErrors(prev => ({
                ...prev,
                phone: "Phone number must be between 10 and 11 digits."
              }));
            } else {
              setErrors(prev => ({ ...prev, phone: "" }));
            }
          }}
          onKeyDown={(e) => {
            const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
            const isDigit = /^[0-9]$/.test(e.key);
            const selection = window.getSelection().toString();

            if (isDigit && digits.length >= 10 && !selection) {
              e.preventDefault();
            }
          }}
          onPaste={(e) => {
            const pasted = e.clipboardData.getData("text");
            const digits = pasted.replace(/^\+?60/, '').replace(/\D/g, '');
            if (digits.length > 10) {
              e.preventDefault();
            }
          }}
          required
          className="w-full p-2 border border-black rounded-md"
        />
        {errors.phone && <div style={errorStyle}>{errors.phone}</div>}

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

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button type="submit" disabled={loading} style={saveBtnStyle}>
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button type="button" onClick={() => setEditAdmin(null)} style={cancelBtnStyle}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
)}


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
      zIndex: 9999
    }}
  >
    <div
      style={{
        backgroundColor: "#fff",
        padding: 24,
        borderRadius: 8,
        maxWidth: 500,
        width: "100%",
        position: "relative"
      }}
    >
      {message.text && (
        <div
          style={{
            position: "absolute",
            top: -60,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 10000,
            backgroundColor: message.type === "success" ? "#d1e7dd" : "#f8d7da",
            color: message.type === "success" ? "#0f5132" : "#842029",
            border: `1px solid ${message.type === "success" ? "#badbcc" : "#f5c2c7"}`,
            padding: "12px 16px",
            borderRadius: 6,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            fontSize: 14,
            fontWeight: 500,
            minWidth: 280,
            textAlign: "center"
          }}
        >
          {message.text}
        </div>
      )}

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
          cursor: "pointer"
        }}
        title="Close"
      >
        &times;
      </button>

      <h3>Add New Admin</h3>
        <form
          onSubmit={handleNewAdminSubmit}
          style={{ display: "flex", flexDirection: "column", gap: 10 }}
        >
          {["name", "phone", "email", "password", "confirmPassword"].map((field) => (
            <div key={field}>
              <label>{field.charAt(0).toUpperCase() + field.slice(1)}:</label>

        {field === "phone" ? (
          <>
            <PhoneInput
              id="phone"
              name="phone"
              international
              defaultCountry="MY"
              value={newAdminForm.phone}
              onChange={(value) => {
                const digits = value?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
                if (digits.length <= 10) {
                  setNewAdminForm(prev => ({ ...prev, phone: value }));
                }

                if (digits.length > 10) {
                  setErrors(prev => ({
                    ...prev,
                    phone: "Phone number must not exceed 10 digits."
                  }));
                } else {
                  setErrors(prev => ({ ...prev, phone: "" }));
                }
                setConfirmError("");
              }}
              onKeyDown={(e) => {
                const digits = newAdminForm.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
                const isDigit = /^[0-9]$/.test(e.key);
                const selection = window.getSelection().toString();

                // Prevent input if already 10 digits and not replacing selection
                if (isDigit && digits.length >= 10 && !selection) {
                  e.preventDefault();
                }
              }}
              onPaste={(e) => {
                const pasted = e.clipboardData.getData("text");
                const digits = newAdminForm.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
                if (digits.length !== 10) {
                  newErrors.phone = "Phone number must be exactly 10 digits.";
                }
              }}
              required
              className="w-full p-2 border border-black rounded-md"
            />
            {errors.phone && <div style={errorStyle}>{errors.phone}</div>}
          </>
          ) : field === "password" || field === "confirmPassword" ? (
          <>
            <div style={{ position: "relative" }}>
              <input
                type={
                  field === "password"
                    ? showPassword ? "text" : "password"
                    : showConfirmPassword ? "text" : "password"
                }
                name={field}
                value={newAdminForm[field]}
                onChange={(e) => {
                  const value = e.target.value;
                  setNewAdminForm(prev => ({ ...prev, [field]: value }));
                  setErrors(prev => ({ ...prev, [field]: "" }));
                  setConfirmError("");
                }}
                autoComplete="off"
                required
                minLength={8}
                style={{
                  ...inputStyle,
                  paddingRight: "2.5rem",
                  height: "40px",
                  lineHeight: "40px"
                }}
              />
              <span
                onClick={() =>
                  field === "password"
                    ? setShowPassword(prev => !prev)
                    : setShowConfirmPassword(prev => !prev)
                }
                style={{
                  position: "absolute",
                  top: "30%",
                  right: "10px",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  fontSize: "18px",
                  color: "#555",
                  zIndex: 2,
                  backgroundColor: "transparent"
                }}
                title={
                  field === "password"
                    ? showPassword ? "Hide" : "Show"
                    : showConfirmPassword ? "Hide" : "Show"
                }
              >
                {field === "password"
                  ? showPassword ? "🙈" : "👁️"
                  : showConfirmPassword ? "🙈" : "👁️"}
              </span>
            </div>
            {errors[field] && <div style={errorStyle}>{errors[field]}</div>}
            {field === "password" && (
              <small style={{ color: "#6c757d", fontSize: 12 }}>
                Password must be at least 8 characters.
              </small>
              )}
            </>
          ) : (
            <>
              <input
                type="text"
                name={field}
                value={newAdminForm[field]}
                onChange={(e) => {
                  const value = e.target.value;
                  setNewAdminForm(prev => ({ ...prev, [field]: value }));
                  setErrors(prev => ({ ...prev, [field]: "" }));
                  setConfirmError("");
                }}
                autoComplete="off"
                required
                style={inputStyle}
              />
              {errors[field] && <div style={errorStyle}>{errors[field]}</div>}
            </>
          )}
        </div>
      ))}
      {confirmError && <div style={errorStyle}>{confirmError}</div>}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
        <button type="button" onClick={() => setShowPopup(false)} style={cancelBtnStyle}>
          Close
        </button>
        <button type="submit" style={saveBtnStyle}>
          Save
        </button>
      </div>
    </form>
    </div>
  </div>
)}
    </div>
  );
};

const thStyle = { padding: 10, textAlign: 'left' };
const tdStyle = { padding: 10, borderBottom: '1px solid #ddd' };
const inputStyle = { width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc' };
const buttonStyle = { backgroundColor: '#007bff', color: '#fff', padding: '6px 12px', border: 'none', borderRadius: 4 };
const saveBtnStyle = { ...buttonStyle, backgroundColor: '#2565AE' };
const cancelBtnStyle = { ...buttonStyle, backgroundColor: '#6c757d' };
const errorStyle = { color: 'red', fontSize: 14 };

export default AdminManage;