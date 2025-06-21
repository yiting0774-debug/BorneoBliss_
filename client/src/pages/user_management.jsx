// import React, { useState, useEffect } from 'react';
// import axios from "axios";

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
//     country: "",
//     admin: false
//   });
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const fetchUsers = () => {
//     api.get("/user_management")
//       .then(response => {
//         setUsers(response.data);
//       })
//       .catch(() => {
//         setMessage("Failed to fetch users.");
//       });
//   };

//   const handleEditClick = (user) => {
//     setEditUser(user);
//     setFormData({
//       user_id: user.user_id,
//       name: user.name,
//       phone: user.phone,
//       email: user.email,
//       country: user.country,
//       admin: user.admin === 1 || user.admin === true
//     });
//     setMessage("");
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//   };

//   const handleCheckboxChange = (e) => {
//     setFormData(prev => ({ ...prev, admin: e.target.checked }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);
//     api.post("/user_management", formData)
//       .then(response => {
//         setMessage(response.data.message);
//         if (response.data.success) {
//           setUsers(prevUsers =>
//             prevUsers.map(user =>
//               user.user_id === formData.user_id
//                 ? { ...user, ...formData }
//                 : user
//             )
//           );
//           setEditUser(null);
//         }
//       })
//       .catch(() => {
//         setMessage("Failed to update user.");
//       })
//       .finally(() => setLoading(false));
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>User List</h2>
//       {message && <p>{message}</p>}

//       <table border="1" cellPadding="10" cellSpacing="0" style={{ width: "100%", marginBottom: 20 }}>
//         <thead>
//           <tr>
//             <th>ID</th><th>Name</th><th>Phone</th><th>Email</th><th>Country</th><th>Admin</th><th>Edited By</th><th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.length === 0 ? (
//             <tr><td colSpan="8">No users found.</td></tr>
//           ) : (
//             users.map(user => (
//               <tr key={user.user_id}>
//                 <td>{user.user_id}</td>
//                 <td>{user.name}</td>
//                 <td>{user.phone}</td>
//                 <td>{user.email}</td>
//                 <td>{user.country}</td>
//                 <td>{user.admin ? "Yes" : "No"}</td>
//                 <td>{user.admin_name || "-"}</td>
//                 <td><button onClick={() => handleEditClick(user)}>Edit</button></td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>

//       {editUser && (
//         <div>
//           <h3>Edit User: {editUser.name}</h3>
//           <form onSubmit={handleSubmit}>
//             <input type="hidden" name="user_id" value={formData.user_id} />

//             <label>Name:</label><br />
//             <input type="text" name="name" value={formData.name} onChange={handleChange} required /><br />

//             <label>Phone:</label><br />
//             <input type="text" name="phone" value={formData.phone} onChange={handleChange} /><br />

//             <label>Email:</label><br />
//             <input type="email" name="email" value={formData.email} onChange={handleChange} required /><br />

//             <label>Country:</label><br />
//             <input type="text" name="country" value={formData.country} onChange={handleChange} /><br />

//             <label>
//               <input
//                 type="checkbox"
//                 name="admin"
//                 checked={formData.admin}
//                 onChange={handleCheckboxChange}
//               />
//               Is Admin
//             </label><br /><br />

//             <button type="submit" disabled={loading}>
//               {loading ? "Saving..." : "Save Changes"}
//             </button>
//             <button type="button" onClick={() => setEditUser(null)} disabled={loading} style={{ marginLeft: 10 }}>
//               Cancel
//             </button>
//           </form>
//         </div>
//       )}
//     </div>
//   );
// };
import React, { useState, useEffect } from 'react';
import axios from "axios";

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
    e.target.setCustomValidity(""); // Clear built-in validation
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

const handleSubmit = (e) => {
  e.preventDefault();
  const newErrors = {};

  // Basic empty field validation
  if (!formData.name.trim()) newErrors.name = "Name is required.";
  if (!formData.phone.trim()) newErrors.phone = "Phone is required.";
  if (!formData.email.trim()) newErrors.email = "Email is required.";
  if (!formData.country.trim()) newErrors.country = "Country is required.";

  // Check duplicate name
  const nameExists = users.some(
    user =>
      user.name.trim().toLowerCase() === formData.name.trim().toLowerCase() &&
      user.user_id !== formData.user_id
  );

  if (nameExists) {
    alert("The name already exists. Please choose another name.");
    setErrors({ name: "Duplicate name" });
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
    alert("The email already exists. Please use another email.");
    setErrors({ email: "Duplicate email" });
    document.querySelector('[name="email"]')?.focus();
    return;
  }

  // If required field errors exist
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    alert("Please fill in all required fields.");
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
      <h2 style={{ color: '#333', marginBottom: '20px' }}>👤 Manage Users</h2>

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

      {/* Table */}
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
                <td colSpan="6" style={{ textAlign: 'center', padding: '16px', color: '#666' }}>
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
                        cursor: 'pointer'
                      }}>
                      Edit
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Edit Form */}
      {editUser && (
        <div style={{ marginTop: '30px' }}>
          <h3>Edit User: {editUser.name}</h3>
          <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
            <input type="hidden" name="user_id" value={formData.user_id} />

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
            {errors.name && <div style={{ color: "red", marginBottom: "8px" }}>{errors.name}</div>}

            <label>Phone:</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              autoComplete="off"
              style={inputStyle}
            />
            {errors.phone && <div style={{ color: "red", marginBottom: "8px" }}>{errors.phone}</div>}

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
            {errors.email && <div style={{ color: "red", marginBottom: "8px" }}>{errors.email}</div>}

            <label>Country:</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              autoComplete="off"
              style={inputStyle}
            />
            {errors.country && <div style={{ color: "red", marginBottom: "8px" }}>{errors.country}</div>}

            <button type="submit" disabled={loading} style={saveBtnStyle}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <button type="button" onClick={() => setEditUser(null)} style={cancelBtnStyle}>
              Cancel
            </button>
          </form>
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
