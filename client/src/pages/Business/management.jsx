import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BusinessManagement = () => {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
      const response = await axios.get('http://localhost:5174/business/management');
        setAccounts(response.data);
      } catch (error) {
        console.error('Error fetching business accounts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBusiness();
  }, []);

  return (
    <div style={styles.container}>
      <h2>Business Account Management</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.input}>#</th>
            <th style={styles.input}>Company Name</th>
            <th style={styles.input}>Business Reg. No.</th>
            <th style={styles.input}>Email</th>
            <th style={styles.input}>Phone</th>
            <th style={styles.input}>Account Manager</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="6">Loading...</td></tr>
          ) : accounts.length > 0 ? (
            accounts.map((acc, index) => (
              <tr key={acc.user_id} style={index % 2 === 0 ? styles.evenRow : null}>
                <td style={styles.td}>{index + 1}</td>
                <td style={styles.td}>{acc.company_name}</td>
                <td style={styles.td}>{acc.business_reg_number}</td>
                <td style={styles.td}>{acc.email}</td>
                <td style={styles.td}>{acc.phone}</td>
                <td style={styles.td}>{acc.account_manager}</td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="6">No business accounts found.</td></tr>
          )}
        </tbody>
      </table>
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
