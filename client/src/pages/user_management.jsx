// import React, { useState, useEffect } from 'react';
// import axios from "axios";
// import 'react-phone-number-input/style.css';
// import PhoneInput from 'react-phone-number-input';

// const api = axios.create({
//   baseURL: "http://localhost:5174",
//   withCredentials: true,
// });

// const ManageUser = () => {
//   const [users, setUsers] = useState([]);
//   const [editUser, setEditUser] = useState(null);
//   const [formData, setFormData] = useState({
//     user_id: "",
//     name: "",
//     phone: "",
//     email: "",
//     country: ""
//   });
//     const [errors, setErrors] = useState({});
//   const [message, setMessage] = useState({ text: '', type: '' });
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     api.get("/user_management")
//       .then(response => setUsers(response.data))
//       .catch(() => setMessage({ text: "Failed to fetch users.", type: "error" }));
//   };

//   const handleEditClick = (user) => {
//     setEditUser(user);
//     setFormData({
//       user_id: user.user_id,
//       name: user.name,
//       phone: user.phone,
//       email: user.email,
//       country: user.country
//     });
//     setErrors({});
//     setMessage({ text: '', type: '' });
//   };

//   const handleChange = (e) => {
//     e.target.setCustomValidity(""); // Clear built-in validation
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     setErrors(prev => ({ ...prev, [name]: '' }));
//   };

//   const handleBlur = (e) => {
//     if (e.target.name === "email") {
//       const { validity, value } = e.target;
//       if (validity.valueMissing) {
//         e.target.setCustomValidity("Please enter your email.");
//       } else if (validity.typeMismatch) {
//         e.target.setCustomValidity(
//           `Please include an '@' in the email address. '${value}' is missing an '@'.`
//         );
//       } else {
//         e.target.setCustomValidity("");
//       }
//     }
//   };

//   const handlePhoneChange = (value) => {
//      setFormData(prev => ({ ...prev, phone: value }));
//   };

// const handleSubmit = (e) => {
//   e.preventDefault();
//   const newErrors = {};

//   // Existing required field checks
//   if (!formData.name.trim()) newErrors.name = "Name is required.";
//   if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
//   if (!formData.email.trim()) newErrors.email = "Email is required.";
//   if (!formData.country.trim()) newErrors.country = "Country is required.";

//   // ✅ ADD THIS BLOCK (only new addition)
//   const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
//   if (digits.length < 10 || digits.length > 11) {
//     newErrors.phone = "Phone number must be between 10 and 11 digits.";
//   }
  
//     // ✅ Check valid email structure
//     const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
//     const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailPattern.test(formData.email)) {
//       alert("Please enter a valid email address using Gmail, Hotmail, or Yahoo (e.g., name@gmail.com).");
//       return;
//     }

//     const emailDomain = formData.email.split('@')[1]?.toLowerCase();
//     if (!allowedDomains.includes(emailDomain)) {
//       alert("Only Gmail, Hotmail, or Yahoo email addresses are allowed.");
//       return;
//     }


//   if (!allowedDomains.includes(emailDomain)) {
//     alert("Only Gmail, Hotmail, or Yahoo email addresses are allowed.");
//     return;
//   }
//   // Check duplicate name
//   const nameExists = users.some(
//     user =>
//       user.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
//       user.user_id !== formData.user_id
//   );

//   if (nameExists) {
//     alert("The name already exists. Please choose another name.");
//     setErrors({ name: "Duplicate name" });
//     document.querySelector('[name="name"]')?.focus();
//     return;
//   }

//   // Check duplicate email
//   const emailExists = users.some(
//     user =>
//       user.email.trim().toLowerCase() === formData.email.trim().toLowerCase() &&
//       user.user_id !== formData.user_id
//   );

//   if (emailExists) {
//     alert("The email already exists. Please use another email.");
//     setErrors({ email: "Duplicate email" });
//     document.querySelector('[name="email"]')?.focus();
//     return;
//   }

//   // If required field errors exist
//   if (Object.keys(newErrors).length > 0) {
//     setErrors(newErrors);
//     alert("Please fill in all required fields.");
//     return;
//   }

//   // Proceed to submit
//   setLoading(true);
//   api.post("/user_management", formData)
//     .then(response => {
//       setMessage({
//         text: response.data.message,
//         type: response.data.success ? "success" : "error"
//       });

//       if (response.data.success) {
//         setUsers(prev =>
//           prev.map(user =>
//             user.user_id === formData.user_id ? { ...user, ...formData } : user
//           )
//         );
//         setEditUser(null);
//       }
//     })
//     .catch(() => setMessage({ text: "Failed to update user.", type: "error" }))
//     .finally(() => setLoading(false));
// };


//   useEffect(() => {
//     if (message.text) {
//       const timer = setTimeout(() => {
//         setMessage({ text: '', type: '' });
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [message]);

//   return (
//     <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
//       <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>
//         👤 Manage Users
//       </h2>

//       {message.text && (
//         <div
//           style={{
//             position: 'fixed',
//             top: '20px',
//             left: '50%',
//             transform: 'translateX(-50%)',
//             zIndex: 1050,
//             maxWidth: '600px',
//             width: 'calc(100% - 40px)',
//           }}
//         >
//           <div
//             style={{
//               display: 'flex',
//               alignItems: 'center',
//               gap: '10px',
//               borderRadius: '8px',
//               padding: '12px 16px',
//               fontSize: '16px',
//               fontWeight: '500',
//               boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
//               backgroundColor: message.type === 'success' ? '#d1e7dd' : '#f8d7da',
//               color: message.type === 'success' ? '#0f5132' : '#842029',
//               border: `1px solid ${message.type === 'success' ? '#badbcc' : '#f5c2c7'}`,
//             }}
//           >
//             <svg width="20" height="20" role="img" aria-label="icon">
//               <use xlinkHref={`#${message.type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill'}`} />
//             </svg>
//             <span>{message.text}</span>
//           </div>
//         </div>
//       )}

//       {/* SVG icons */}
//       <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
//         <symbol id="check-circle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 
//             0 0 0-1.08.022L7.477 9.417 5.384 
//             7.323a.75.75 0 0 0-1.06 
//             1.06L6.97 11.03a.75.75 0 0 0 
//             1.079-.02l3.992-4.99a.75.75 0 0 
//             0-.01-1.05z" />
//         </symbol>
//         <symbol id="exclamation-triangle-fill" fill="currentColor" viewBox="0 0 16 16">
//           <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 
//             0L.165 13.233c-.457.778.091 
//             1.767.98 1.767h13.713c.889 0 
//             1.438-.99.98-1.767L8.982 
//             1.566zM8 5c.535 0 .954.462.9.995l-.35 
//             3.507a.552.552 0 0 1-1.1 
//             0L7.1 5.995A.905.905 0 0 1 8 
//             5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
//         </symbol>
//       </svg>

//       {/* Table */}
//       <div style={{ overflowX: 'auto' }}>
//         <table style={{
//           width: '100%',
//           borderCollapse: 'collapse',
//           background: '#fff',
//           borderRadius: '8px',
//           overflow: 'hidden',
//           boxShadow: '0 4px 10px rgba(0, 0, 0, 0.06)',
//           fontSize: '14px'
//         }}>
//           <thead style={{ backgroundColor: '#2565AE', color: '#fff' }}>
//             <tr>
//               <th style={thStyle}>ID</th>
//               <th style={thStyle}>Name</th>
//               <th style={thStyle}>Phone</th>
//               <th style={thStyle}>Email</th>
//               <th style={thStyle}>Country</th>
//               <th style={thStyle}>Managed By</th>
//               <th style={thStyle}>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.length === 0 ? (
//               <tr>
//                 <td colSpan="6" style={{ textAlign: 'center', padding: '16px', color: '#666' }}>
//                   No users found.
//                 </td>
//               </tr>
//             ) : (
//               users.map(user => (
//                 <tr key={user.user_id} style={{ backgroundColor: '#f4fbff' }}>
//                   <td style={tdStyle}>{user.user_id}</td>
//                   <td style={tdStyle}>{user.name}</td>
//                   <td style={tdStyle}>{user.phone}</td>
//                   <td style={tdStyle}>{user.email}</td>
//                   <td style={tdStyle}>{user.country}</td>
//                   <td style={tdStyle}>{user.admin_name ? user.admin_name : '-'}</td>
//                   <td style={tdStyle}>
//                     <button
//                       onClick={() => handleEditClick(user)}
//                       style={{
//                         padding: '6px 12px',
//                         backgroundColor: '#007bff',
//                         color: '#fff',
//                         border: 'none',
//                         borderRadius: '5px',
//                         cursor: 'pointer'
//                       }}>
//                       Edit
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//       </div>

//       {editUser && (
//         <div
//           onClick={(e) => e.target.id === "overlay" && setEditUser(null)}
//           id="overlay"
//           style={{
//             position: "fixed",
//             top: 0,
//             left: 0,
//             width: "100vw",
//             height: "100vh",
//             backgroundColor: "rgba(0,0,0,0.5)",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center",
//             zIndex: 9999
//           }}
//         >
//           <div
//             style={{
//               backgroundColor: "#fff",
//               padding: 24,
//               borderRadius: 8,
//               maxWidth: 500,
//               width: "100%",
//               position: "relative"
//             }}
//           >
//             <button
//               onClick={() => setEditUser(null)}
//               style={{
//                 position: "absolute",
//                 top: 10,
//                 right: 10,
//                 background: "none",
//                 border: "none",
//                 fontSize: 22,
//                 color: "#888",
//                 cursor: "pointer"
//               }}
//               title="Close"
//             >
//               &times;
//             </button>

//             <h3>Edit User: {editUser.name}</h3>
//             <form onSubmit={handleSubmit} style={{ maxWidth: '100%' }}>
//               <input type="hidden" name="user_id" value={formData.user_id} />

//               <label>Name:</label>
//               <input
//                 type="text"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 autoComplete="off"
//                 style={inputStyle}
//               />
//               {errors.name && <div style={{ color: "red", marginBottom: "8px" }}>{errors.name}</div>}

//               <label>Phone:</label>
//               <PhoneInput
//                 id="phone"
//                 name="phone"
//                 international
//                 defaultCountry="MY"
//                 value={formData.phone}
//                 onChange={(value) => {
//                   const digits = value?.replace(/^\+?60/, '').replace(/\D/g, '');
//                   setFormData(prev => ({ ...prev, phone: value }));

//                   if (digits.length < 1 || digits.length > 10) {
//                     setErrors(prev => ({
//                       ...prev,
//                       phone: "Phone number must be between 10 and 11 digits."
//                     }));
//                   } else {
//                     setErrors(prev => ({ ...prev, phone: "" }));
//                   }
//                 }}
//                 onKeyDown={(e) => {
//                   const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
//                   const isDigit = /^[0-9]$/.test(e.key);
//                   const selection = window.getSelection().toString();

//                   if (isDigit && digits.length >= 10 && !selection) {
//                     e.preventDefault();
//                   }
//                 }}
//                 onPaste={(e) => {
//                   const pasted = e.clipboardData.getData("text");
//                   const digits = pasted.replace(/^\+?60/, '').replace(/\D/g, '');
//                   if (digits.length > 10) {
//                     e.preventDefault();
//                   }
//                 }}
//                 required
//                 className="w-full p-2 border border-black rounded-md"
//               />
//               {errors.phone && <div style={{ color: "red", marginBottom: "8px" }}>{errors.phone}</div>}

//               <label>Email:</label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 onBlur={handleBlur}
//                 required
//                 autoComplete="off"
//                 style={inputStyle}
//               />
//               {errors.email && <div style={{ color: "red", marginBottom: "8px" }}>{errors.email}</div>}

//               <label>Country:</label>
//               <input
//                 type="text"
//                 name="country"
//                 value={formData.country}
//                 onChange={handleChange}
//                 required
//                 autoComplete="off"
//                 style={inputStyle}
//               />
//               {errors.country && <div style={{ color: "red", marginBottom: "8px" }}>{errors.country}</div>}

//               <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 12 }}>
//                 <button type="submit" disabled={loading} style={saveBtnStyle}>
//                   {loading ? "Saving..." : "Save Changes"}
//                 </button>
//                 <button type="button" onClick={() => setEditUser(null)} style={cancelBtnStyle}>
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const thStyle = {
//   padding: '12px',
//   textAlign: 'left',
//   fontWeight: '600'
// };

// const tdStyle = {
//   padding: '10px',
//   borderBottom: '1px solid #ddd'
// };

// const inputStyle = {
//   width: '100%',
//   padding: '8px',
//   margin: '6px 0 8px',
//   borderRadius: '5px',
//   border: '1px solid #ccc'
// };

// const saveBtnStyle = {
//   padding: '8px 16px',
//   backgroundColor: '#28a745',
//   color: '#fff',
//   border: 'none',
//   borderRadius: '5px',
//   cursor: 'pointer',
//   marginRight: '10px'
// };

// const cancelBtnStyle = {
//   padding: '8px 16px',
//   backgroundColor: '#6c757d',
//   color: '#fff',
//   border: 'none',
//   borderRadius: '5px',
//   cursor: 'pointer'
// };
import React, { useState, useEffect } from 'react';
import axios from "axios";
import 'react-phone-number-input/style.css';
import PhoneInput from 'react-phone-number-input';
import { CountrySelect, StateSelect, CitySelect } from "react-country-state-city";import "react-country-state-city/dist/react-country-state-city.css";

const api = axios.create({
  baseURL: "http://localhost:5174",
  withCredentials: true,
});

const ManageUser = () => {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const [formData, setFormData] = useState({
    user_id: "",
    name: "",
    phone: "",
    email: "",
    country: ""
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [deleteLoadingId, setDeleteLoadingId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    api.get("/user_management")
      .then(response => setUsers(response.data))
      .catch(() => setMessage({ text: "Failed to fetch users.", type: "error" }));
  };

  const handleEditClick = (user) => {
    setEditUser(user);
    setFormData({
      user_id: user.user_id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      country: user.country
    });
    setErrors({});
    setMessage({ text: '', type: '' });
  };

  const handleChange = (e) => {
    e.target.setCustomValidity("");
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
        e.target.setCustomValidity(
          `Please include an '@' in the email address. '${value}' is missing an '@'.`
        );
      } else {
        e.target.setCustomValidity("");
      }
    }
  };

  const handlePhoneChange = (value) => {
    setFormData(prev => ({ ...prev, phone: value }));
  };

  const handleDelete = (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setDeleteLoadingId(userId);

      api.delete(`/user_management/${userId}`)
        .then(response => {
          setMessage({
            text: response.data.message || "User deleted successfully",
            type: "success"
          });
          setUsers(prevUsers => prevUsers.filter(user => user.user_id !== userId));
        })
        .catch(error => {
          console.error("Delete error:", error);
          setMessage({
            text: error.response?.data?.message || "Failed to delete user",
            type: "error"
          });
        })
        .finally(() => setDeleteLoadingId(null));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const allowedDomains = ['gmail.com', 'hotmail.com', 'yahoo.com'];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Required field checks
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
    if (!formData.email.trim()) newErrors.email = "Email is required.";
    if (!formData.country.trim()) newErrors.country = "Country is required.";

    // Phone validation
    const digits = formData.phone?.replace(/^\+?60/, '').replace(/\D/g, '') || '';
    if (digits.length < 10 || digits.length > 11) {
      newErrors.phone = "Phone number must be between 10 and 11 digits.";
    }

    // Email validation
    if (!emailPattern.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
      return newErrors;
    }

    const emailDomain = formData.email.split('@')[1]?.toLowerCase();
    if (!allowedDomains.includes(emailDomain)) {
      newErrors.email = "Only Gmail, Hotmail, or Yahoo email addresses are allowed.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    // Check for validation errors
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Check duplicate name
    const nameExists = users.some(
      user =>
        user.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
        user.user_id !== formData.user_id
    );

    if (nameExists) {
      setErrors({ name: "This name already exists. Please choose another name." });
      document.querySelector('[name="name"]')?.focus();
      return;
    }

    // Check duplicate email
    const emailExists = users.some(
      user =>
        user.email.trim().toLowerCase() === formData.email.trim().toLowerCase() &&
        user.user_id !== formData.user_id
    );

    if (emailExists) {
      setErrors({ email: "This email already exists. Please use another email." });
      document.querySelector('[name="email"]')?.focus();
      return;
    }

    // Proceed to submit
    setLoading(true);
    api.post("/user_management", formData)
      .then(response => {
        setMessage({
          text: response.data.message,
          type: response.data.success ? "success" : "error"
        });

        if (response.data.success) {
          setUsers(prev =>
            prev.map(user =>
              user.user_id === formData.user_id ? { ...user, ...formData } : user
            )
          );
          setEditUser(null);
        }
      })
      .catch(() => setMessage({ text: "Failed to update user.", type: "error" }))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (message.text) {
      const timer = setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div style={{ padding: '30px', fontFamily: 'Segoe UI, sans-serif' }}>
      <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>
        👤 Manage Users
      </h2>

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

      <div style={{ overflowX: 'auto' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          background: '#fff',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.06)',
          fontSize: '14px'
        }}>
          <thead style={{ backgroundColor: '#2565AE', color: '#fff' }}>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Phone</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Country</th>
              <th style={thStyle}>Managed By</th>
              <th style={thStyle}>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '16px', color: '#666' }}>
                  No users found.
                </td>
              </tr>
            ) : (
              users.map(user => (
                <tr key={user.user_id} style={{ backgroundColor: '#f4fbff' }}>
                  <td style={tdStyle}>{user.user_id}</td>
                  <td style={tdStyle}>{user.name}</td>
                  <td style={tdStyle}>{user.phone}</td>
                  <td style={tdStyle}>{user.email}</td>
                  <td style={tdStyle}>{user.country}</td>
                  <td style={tdStyle}>{user.admin_name ? user.admin_name : '-'}</td>
                  <td style={tdStyle}>
                    <button
                      onClick={() => handleEditClick(user)}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: '#007bff',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer',
                        marginRight: '8px'
                      }}>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user.user_id)}
                      disabled={deleteLoadingId === user.user_id}
                      style={{
                        padding: '6px 12px',
                        backgroundColor: deleteLoadingId === user.user_id ? '#ccc' : '#dc3545',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '5px',
                        cursor: 'pointer'
                      }}>
                      {deleteLoadingId === user.user_id ? 'Deleting...' : 'Delete'}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {editUser && (
        <div
          onClick={(e) => e.target.id === "overlay" && setEditUser(null)}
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
              onClick={() => setEditUser(null)}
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

            <h3 style={{ fontSize: '22px',  fontWeight: '600', textAlign: 'center', marginBottom: '16px' }}>Edit User: {editUser.name}</h3>
            <form onSubmit={handleSubmit} style={{ maxWidth: '100%' }}>
              <input type="hidden" name="user_id" value={formData.user_id} />

              <div style={{ marginBottom: '12px' }}>
                <label>Name:</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="off"
                  style={inputStyle}
                />
                {errors.name && <div style={{ color: "red", fontSize: "12px" }}>{errors.name}</div>}
              </div>

              <div style={{ marginBottom: '12px' }}>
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

                    if (digits.length < 10 || digits.length > 11) {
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

                    if (isDigit && digits.length >= 11 && !selection) {
                      e.preventDefault();
                    }
                  }}
                  onPaste={(e) => {
                    const pasted = e.clipboardData.getData("text");
                    const digits = pasted.replace(/^\+?60/, '').replace(/\D/g, '');
                    if (digits.length > 11) {
                      e.preventDefault();
                    }
                  }}
                  required
                  className="w-full p-2 border border-black rounded-md"
                />
                {errors.phone && <div style={{ color: "red", fontSize: "12px" }}>{errors.phone}</div>}
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label>Email:</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  autoComplete="off"
                  style={inputStyle}
                />
                {errors.email && <div style={{ color: "red", fontSize: "12px" }}>{errors.email}</div>}
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label>Country:</label>
                  <CountrySelect
                    onChange={(e) => {
                      setFormData(prev => ({
                        ...prev,
                        country: e.name
                      }));
                      setErrors(prev => ({ ...prev, country: '' }));
                    }}
                    placeHolder="Select Country"
                    style={{
                      container: { position: 'relative', width: '100%' },
                      input: { 
                        width: '100%',
                        padding: '10px 12px',
                        border: '1px solid #d1d5db',
                        borderRadius: '6px',
                        backgroundColor: 'white',
                        cursor: 'pointer',
                        transition: 'border-color 0.2s'
                      },
                      dropdown: {
                        position: 'absolute',
                        width: '100%',
                        maxHeight: '300px',
                        overflowY: 'auto',
                        marginTop: '4px',
                        background: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '6px',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                        zIndex: 10
                      }
                    }}
                  />
                {errors.country && <div style={{ color: "red", fontSize: "12px" }}>{errors.country}</div>}
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 12 }}>
                <button type="submit" disabled={loading} style={saveBtnStyle}>
                  {loading ? "Saving..." : "Save Changes"}
                </button>
                <button type="button" onClick={() => setEditUser(null)} style={cancelBtnStyle}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Style constants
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
  padding: '8px',
  margin: '6px 0 8px',
  borderRadius: '5px',
  border: '1px solid #ccc'
};

const saveBtnStyle = {
  padding: '8px 16px',
  backgroundColor: '#28a745',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  marginRight: '10px'
};

const cancelBtnStyle = {
  padding: '8px 16px',
  backgroundColor: '#6c757d',
  color: '#fff',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer'
};

export default ManageUser;