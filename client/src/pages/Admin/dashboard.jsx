import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function AdminDashboard() {
  const { admin_id } = useParams();

  const [adminData, setAdminData] = useState(null);
  const [tourCount, setTourCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);
  const [paymentCount, setPaymentCount] = useState(0);
  const [feedbackCount, setFeedbackCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [businessCount, setBusinessCount] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!admin_id) {
      setError('No admin ID provided in the URL.');
      return;
    }

    async function fetchData() {
      try {
        const response = await axios.get(`http://localhost:5174/admin/dashboard/${admin_id}`);
        if (response.data && response.data.success && response.data.admin) {
          const data = response.data;
          setAdminData(data.admin);
          setTourCount(data.tourCount);
          setBookingCount(data.bookingCount);
          setPaymentCount(data.paymentCount);
          setFeedbackCount(data.feedbackCount);
          setUserCount(data.userCount);
          setBusinessCount(data.businessCount);
          setError('');
        } else {
          setError('Invalid admin data received.');
        }
      } catch (error) {
        setError('Failed to load admin data. Please login.');
      }
    }

    fetchData();
  }, [admin_id]);

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  if (!adminData) {
    return <div>Loading...</div>;
  }

  return (
    <div style={styles.body}>
      <h2>Welcome, {adminData.name}</h2>
      <p style={styles.subheading}>Admin Email: {adminData.email}</p>
      <a href="/logout" style={styles.logout}>Logout</a>

      <div style={styles.dashboardContainer}>
        <Card title="Tours" count={tourCount} link="http://localhost:5174/manage_tours" />
        <Card title="Bookings" count={bookingCount} link="http://localhost:5174/view_booking" />
        <Card title="Payments" count={paymentCount} link="http://localhost:5174/verify_payment" />
        <Card title="Feedback" count={feedbackCount} link="http://localhost:5174/feedback_management" />
        <Card title="Users" count={userCount} link="/user_management" />
        <Card title="Business Accounts" count={businessCount} link="/business/management" />
      </div>
    </div>
  );
}

function Card({ title, count, link }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>Total: {count}</p>
      <a href={link}>Manage {title}</a>
    </div>
  );
}

const styles = {
  body: {
    fontFamily: 'Arial',
    padding: '20px',
    backgroundColor: '#f4f4f4',
  },
  subheading: {
    marginBottom: '20px',
    color: '#555',
  },
  logout: {
    float: 'right',
    marginTop: '-60px',
    textDecoration: 'none',
    color: '#007BFF',
    fontWeight: 'bold',
  },
  dashboardContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px',
  },
  card: {
    backgroundColor: '#fff',
    border: '1px solid #ccc',
    padding: '20px',
    borderRadius: '10px',
    width: '250px',
    boxShadow: '2px 2px 10px rgba(0,0,0,0.1)',
  },
};
