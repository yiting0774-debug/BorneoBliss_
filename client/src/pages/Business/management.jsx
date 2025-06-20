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
    phone: ""
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const response = await api.get('/business/management');
        setAccounts(response.data);
      } catch (error) {
        setMessage("Failed to fetch business accounts.");
      } finally {
        setLoading(false);
      }
    };
    fetchBusiness();
  }, []);

  const handleEditClick = (acc) => {
    setEditAccount(acc);
    setFormData({
      user_id: acc.user_id,
      company_name: acc.company_name,
      business_reg_number: acc.business_reg_number,
      email: acc.email,
      phone: acc.phone
    });
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/business/management', formData);
      setMessage(response.data.message);
      if (response.data.success) {
        setAccounts((prev) =>
          prev.map((acc) =>
            acc.user_id === formData.user_id ? { ...acc, ...formData } : acc
          )
        );
        setEditAccount(null);
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to update business account.");
    }
  };
 return (
    <div style={styles.container}>
      <h2>Business Account Management</h2>
      {message && <p>{message}</p>}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.input}>#</th>
            <th style={styles.input}>Company Name</th>
            <th style={styles.input}>Business Reg. No.</th>
            <th style={styles.input}>Email</th>
            <th style={styles.input}>Phone</th>
            <th style={styles.input}>Account Manager</th>
            <th style={styles.input}>Action</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="7">Loading...</td></tr>
          ) : accounts.length > 0 ? (
            accounts.map((acc, index) => (
              <tr key={acc.user_id} style={index % 2 === 0 ? styles.evenRow : null}>
                <td style={styles.td}>{index + 1}</td>
                <td style={styles.td}>{acc.company_name}</td>
                <td style={styles.td}>{acc.business_reg_number}</td>
                <td style={styles.td}>{acc.email}</td>
                <td style={styles.td}>{acc.phone}</td>
                <td style={styles.td}>{acc.account_manager || "-"}</td>
                <td style={styles.td}>
                  <button onClick={() => handleEditClick(acc)}>Edit</button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="7">No business accounts found.</td></tr>
          )}
        </tbody>
      </table>

      {editAccount && (
        <div style={{ marginTop: 30 }}>
          <h3>Edit Business Account</h3>
          <form onSubmit={handleSubmit}>
            <input type="hidden" name="user_id" value={formData.user_id} />

            <label>Company Name:</label><br />
            <input name="company_name" value={formData.company_name} onChange={handleChange} required /><br />

            <label>Business Reg. No.:</label><br />
            <input name="business_reg_number" value={formData.business_reg_number} onChange={handleChange} /><br />

            <label>Email:</label><br />
            <input name="email" type="email" value={formData.email} onChange={handleChange} required /><br />

            <label>Phone:</label><br />
            <input name="phone" value={formData.phone} onChange={handleChange} /><br /><br />

            <label>Account Manager:</label><br />
            <input name="account_manager" value={formData.account_manager} onChange={handleChange} /><br /><br />

            <button type="submit">Save Changes</button>
            <button type="button" onClick={() => setEditAccount(null)} style={{ marginLeft: 10 }}>
              Cancel
            </button>
          </form>
        </div>
      )}

      <a href="http://localhost:5174/admin/dashboard" style={styles.backLink}>← Back to Dashboard</a>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#f4f4f4'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white'
  },
  input: {
    padding: '12px',
    border: '1px solid #ddd',
    backgroundColor: '#007BFF',
    color: 'white',
    textAlign: 'left'
  },
  td: {
    padding: '12px',
    border: '1px solid #ddd',
    textAlign: 'left'
  },
  evenRow: {
    backgroundColor: '#f9f9f9'
  },
  backLink: {
    marginTop: '20px',
    display: 'inline-block',
    backgroundColor: '#ddd',
    padding: '10px 15px',
    borderRadius: '5px',
    textDecoration: 'none',
    color: '#000'
  }
};

export default BusinessManagement;