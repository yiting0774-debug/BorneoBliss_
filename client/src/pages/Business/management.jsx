// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const api = axios.create({
//   baseURL: 'http://localhost:5174',
//   withCredentials: true,
// });

// const BusinessManagement = () => {
//   const [accounts, setAccounts] = useState([]);
//   const [editAccount, setEditAccount] = useState(null);
//   const [formData, setFormData] = useState({
//     user_id: "",
//     company_name: "",
//     business_reg_number: "",
//     email: "",
//     phone: ""
//   });
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     const fetchBusiness = async () => {
//       try {
//         const response = await api.get('/business/management');
//         setAccounts(response.data);
//       } catch (error) {
//         setMessage("Failed to fetch business accounts.");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchBusiness();
//   }, []);

//   const handleEditClick = (acc) => {
//     setEditAccount(acc);
//     setFormData({
//       user_id: acc.user_id,
//       company_name: acc.company_name,
//       business_reg_number: acc.business_reg_number,
//       email: acc.email,
//       phone: acc.phone
//     });
//     setMessage("");
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await api.post('/business/management', formData);
//       setMessage(response.data.message);
//       if (response.data.success) {
//         setAccounts((prev) =>
//           prev.map((acc) =>
//             acc.user_id === formData.user_id ? { ...acc, ...formData } : acc
//           )
//         );
//         setEditAccount(null);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("Failed to update business account.");
//     }
//   };
//  return (
//     <div style={styles.container}>
//       <h2>Business Account Management</h2>
//       {message && <p>{message}</p>}

//       <table style={styles.table}>
//         <thead>
//           <tr>
//             <th style={styles.input}>#</th>
//             <th style={styles.input}>Company Name</th>
//             <th style={styles.input}>Business Reg. No.</th>
//             <th style={styles.input}>Email</th>
//             <th style={styles.input}>Phone</th>
//             <th style={styles.input}>Account Manager</th>
//             <th style={styles.input}>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {loading ? (
//             <tr><td colSpan="7">Loading...</td></tr>
//           ) : accounts.length > 0 ? (
//             accounts.map((acc, index) => (
//               <tr key={acc.user_id} style={index % 2 === 0 ? styles.evenRow : null}>
//                 <td style={styles.td}>{index + 1}</td>
//                 <td style={styles.td}>{acc.company_name}</td>
//                 <td style={styles.td}>{acc.business_reg_number}</td>
//                 <td style={styles.td}>{acc.email}</td>
//                 <td style={styles.td}>{acc.phone}</td>
//                 <td style={styles.td}>{acc.account_manager || "-"}</td>
//                 <td style={styles.td}>
//                   <button onClick={() => handleEditClick(acc)}>Edit</button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr><td colSpan="7">No business accounts found.</td></tr>
//           )}
//         </tbody>
//       </table>

//       {editAccount && (
//         <div style={{ marginTop: 30 }}>
//           <h3>Edit Business Account</h3>
//           <form onSubmit={handleSubmit}>
//             <input type="hidden" name="user_id" value={formData.user_id} />

//             <label>Company Name:</label><br />
//             <input name="company_name" value={formData.company_name} onChange={handleChange} required /><br />

//             <label>Business Reg. No.:</label><br />
//             <input name="business_reg_number" value={formData.business_reg_number} onChange={handleChange} /><br />

//             <label>Email:</label><br />
//             <input name="email" type="email" value={formData.email} onChange={handleChange} required /><br />

//             <label>Phone:</label><br />
//             <input name="phone" value={formData.phone} onChange={handleChange} /><br /><br />

//             <label>Account Manager:</label><br />
//             <input name="account_manager" value={formData.account_manager} onChange={handleChange} /><br /><br />

//             <button type="submit">Save Changes</button>
//             <button type="button" onClick={() => setEditAccount(null)} style={{ marginLeft: 10 }}>
//               Cancel
//             </button>
//           </form>
//         </div>
//       )}

//       <a href="http://localhost:5174/admin/dashboard" style={styles.backLink}>← Back to Dashboard</a>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     padding: '20px',
//     backgroundColor: '#f4f4f4'
//   },
//   table: {
//     width: '100%',
//     borderCollapse: 'collapse',
//     backgroundColor: 'white'
//   },
//   input: {
//     padding: '12px',
//     border: '1px solid #ddd',
//     backgroundColor: '#007BFF',
//     color: 'white',
//     textAlign: 'left'
//   },
//   td: {
//     padding: '12px',
//     border: '1px solid #ddd',
//     textAlign: 'left'
//   },
//   evenRow: {
//     backgroundColor: '#f9f9f9'
//   },
//   backLink: {
//     marginTop: '20px',
//     display: 'inline-block',
//     backgroundColor: '#ddd',
//     padding: '10px 15px',
//     borderRadius: '5px',
//     textDecoration: 'none',
//     color: '#000'
//   }
// };
import React, { useEffect, useState } from 'react';
import axios from 'axios';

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { company_name, business_reg_number, email, phone } = formData;

    if (!company_name.trim() || !business_reg_number.trim() || !email.trim() || !phone.trim()) {
      alert("All fields (Company Name, Business Reg. No., Email, Phone) are required.");
      return;
    }

    const isDuplicateCompany = accounts.some(acc =>
      acc.company_name.toLowerCase() === company_name.toLowerCase() && acc.user_id !== formData.user_id);
    if (isDuplicateCompany) {
      alert("This company name already exists. Please use a different one.");
      return;
    }

    const isDuplicateEmail = accounts.some(acc =>
      acc.email.toLowerCase() === email.toLowerCase() && acc.user_id !== formData.user_id);
    if (isDuplicateEmail) {
      alert("This email already exists. Please use a different one.");
      return;
    }

    try {
      const res = await api.post('/business/management', formData);
      setMessage({ text: res.data.message, type: res.data.success ? "success" : "error" });

      if (res.data.success) {
        await fetchBusiness(); // <-- refresh data from DB after update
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
        <div style={{
          marginTop: '30px', background: '#fff', padding: '20px',
          borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          maxWidth: '500px'
        }}>
          <h3>Edit Business Account</h3>
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="user_id" value={formData.user_id} />

            <label>Company Name:</label><br />
            <input type="text" name="company_name" value={formData.company_name} onChange={handleChange} required style={inputStyle} />

            <label>Business Reg. No.:</label><br />
            <input type="text" name="business_reg_number" value={formData.business_reg_number} onChange={handleChange} required style={inputStyle} />

            <label>Email:</label><br />
            <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} />

            <label>Phone:</label><br />
            <input type="text" name="phone" value={formData.phone} onChange={handleChange} required style={inputStyle} />

            <label>Account Manager:</label><br />
            <input type="text" name="account_manager" value={formData.account_manager} onChange={handleChange} style={inputStyle} />

            <div style={{ marginTop: '10px' }}>
              <button type="submit" style={saveBtnStyle}>Save Changes</button>
              <button type="button" onClick={() => setEditAccount(null)} style={cancelBtnStyle}>Cancel</button>
            </div>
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
