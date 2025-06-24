import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

const api = axios.create({
  baseURL: 'http://localhost:5174',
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
    account_manager: ""
  });
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: "", type: "" });

  const fetchBusiness = async () => {
    try {
      const response = await api.get('/business/management');
      setAccounts(response.data);
    } catch {
      setMessage({ text: "Failed to fetch business accounts.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusiness();
  }, []);

  const handleEditClick = (acc) => {
    setEditAccount(acc);
    setFormData({
      user_id: acc.user_id,
      company_name: acc.company_name,
      business_reg_number: acc.business_reg_number,
      email: acc.email,
      phone: acc.phone,
      account_manager: acc.account_manager || ""
    });
    setMessage({ text: "", type: "" });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handlePhoneChange = (value) => {
     setFormData(prev => ({ ...prev, phone: value }));
  };
const handleSubmit = async (e) => {
  e.preventDefault();

  const { company_name, business_reg_number, email, phone } = formData;

  // Basic empty field validation
  if (!company_name.trim() || !business_reg_number.trim() || !email.trim() || !phone.trim()) {
    alert("All fields (Company Name, Business Reg. No., Email, Phone) are required.");
    return;
  }

    // ✅ Check valid email structure
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.(com|net|org|my|co\.uk|edu|gov)$/i;
  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address (e.g. name@gmail.com).");
    return;
  }
  const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
  const emailDomain = email.split('@')[1]?.toLowerCase();

  if (!emailRegex.test(email)) {
    alert("Please enter a valid email address using Gmail, Hotmail, or Yahoo (e.g., name@gmail.com).");
    return;
  }

  if (!allowedDomains.includes(emailDomain)) {
    alert("Only Gmail, Hotmail, or Yahoo email addresses are allowed.");
    return;
  }

  // Validate phone digits (between 10 and 11)
  const digits = phone.replace(/^\+?60/, '').replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 10) {
    alert("Phone number must be between 10 and 11 digits.");
    return;
  }

  // Duplicate company check
  const isDuplicateCompany = accounts.some(acc =>
    acc.company_name.toLowerCase() === company_name.toLowerCase() &&
    acc.user_id !== formData.user_id);
  if (isDuplicateCompany) {
    alert("This company name already exists. Please use a different one.");
    return;
  }

  // Duplicate email check
  const isDuplicateEmail = accounts.some(acc =>
    acc.email.toLowerCase() === email.toLowerCase() &&
    acc.user_id !== formData.user_id);
  if (isDuplicateEmail) {
    alert("This email already exists. Please use a different one.");
    return;
  }

  try {
    const res = await api.post('/business/management', formData);
    setMessage({ text: res.data.message, type: res.data.success ? "success" : "error" });

    if (res.data.success) {
      await fetchBusiness(); // refresh data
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
    <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
      <h2 style={{ marginBottom: '20px' }}>🏢 Business Account Management</h2>

            {message.text && (
        <div
          style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1050,
            maxWidth: '600px',
            width: 'calc(100% - 40px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              borderRadius: '8px',
              padding: '12px 16px',
              fontSize: '16px',
              fontWeight: '500',
              boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
              backgroundColor: message.type === 'success' ? '#d1e7dd' : '#f8d7da',
              color: message.type === 'success' ? '#0f5132' : '#842029',
              border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}`,
            }}
          >
            <svg width="20" height="20" role="img" aria-label="icon">
              <use xlinkHref={`#${message.type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'}`} />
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

      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', boxShadow: '0 4px 10px rgba(0, 0, 0, 0.06)' }}>
        <thead style={{ backgroundColor: '#2565AE', color: '#fff' }}>
          <tr>
            <th style={thStyle}>#</th>
            <th style={thStyle}>Company Name</th>
            <th style={thStyle}>Business Reg. No.</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Phone</th>
            <th style={thStyle}>Account Manager</th>
            <th style={thStyle}>Edited by</th>
            <th style={thStyle}>Action</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="8" style={tdStyle}>Loading...</td></tr>
          ) : accounts.length > 0 ? (
            accounts.map((acc, index) => (
              <tr key={acc.user_id} style={index % 2 === 0 ? { backgroundColor: '#f4fbff' } : {}}>
                <td style={tdStyle}>{index + 1}</td>
                <td style={tdStyle}>{acc.company_name}</td>
                <td style={tdStyle}>{acc.business_reg_number}</td>
                <td style={tdStyle}>{acc.email}</td>
                <td style={tdStyle}>{acc.phone}</td>
                <td style={tdStyle}>{acc.account_manager || '-'}</td>
                <td style={tdStyle}>{acc.admin_name ? acc.admin_name : '-'}</td>
                <td style={tdStyle}>
                  <button
                    onClick={() => handleEditClick(acc)}
                    style={{
                      padding: '6px 12px', background: '#007BFF',
                      color: '#fff', border: 'none',
                      borderRadius: '5px', cursor: 'pointer'
                    }}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="8" style={{ textAlign: 'center', padding: '16px', color: '#666' }}>No accounts found.</td></tr>
          )}
        </tbody>
      </table>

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
            zIndex: 9999
          }}
        >
          <div
            style={{
              background: '#fff',
              padding: '20px',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              maxWidth: '500px',
              width: '100%',
              position: 'relative'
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
                cursor: "pointer"
              }}
              title="Close"
            >
              &times;
            </button>

            <h3>Edit Business Account</h3>
            <form onSubmit={handleSubmit}>
              <input type="hidden" name="user_id" value={formData.user_id} />

              <label>Company Name:</label>
              <input
                type="text"
                name="company_name"
                value={formData.company_name}
                onChange={handleChange}
                required
                style={inputStyle}
              />

              <label>Business Reg. No.:</label>
              <input
                type="text"
                name="business_reg_number"
                value={formData.business_reg_number}
                onChange={handleChange}
                required
                style={inputStyle}
              />

              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={inputStyle}
              />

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

                  if (digits.length < 1 || digits.length > 10) {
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
              {errors.phone && <div style={{ color: "red", marginBottom: "8px" }}>{errors.phone}</div>}

              <label>Account Manager:</label>
              <input
                type="text"
                name="account_manager"
                value={formData.account_manager}
                onChange={handleChange}
                style={inputStyle}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: '10px' }}>
                <button type="submit" style={saveBtnStyle}>Save Changes</button>
                <button type="button" onClick={() => setEditAccount(null)} style={cancelBtnStyle}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const thStyle = {
  padding: '12px',
  textAlign: 'left',
  fontWeight: '600'
};

const tdStyle = {
  padding: '10px',
  borderBottom: '1px solid #ddd'
};

const inputStyle = {
  width: '100%',
  padding: '10px',
  margin: '8px 0 16px',
  borderRadius: '5px',
  border: '1px solid #ccc'
};

const saveBtnStyle = {
  padding: '10px 16px',
  backgroundColor: '#28a745',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  marginRight: '10px',
  cursor: 'pointer'
};

const cancelBtnStyle = {
  padding: '10px 16px',
  backgroundColor: '#6c757d',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

export default BusinessManagement;
