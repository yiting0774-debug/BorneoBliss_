import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [adminData, setAdminData] = useState(null);
  const [tourCount, setTourCount] = useState('');
  const [bookingCount, setBookingCount] = useState('');
  const [paymentCount, setPaymentCount] = useState('');
  const [feedbackCount, setFeedbackCount] = useState('');
  const [userCount, setUserCount] = useState('');
  const [businessCount, setBusinessCount] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post('http://localhost:5174/admin_dashboard');
        if (response.data && response.data.admin) {
        const data = response.data;
        setAdminData(data.admin);
        setTourCount(data.tourCount);
        setBookingCount(data.bookingCount);
        setPaymentCount(data.paymentCount);
        setFeedbackCount(data.feedbackCount);
        setUserCount(data.userCount);
        setBusinessCount(data.businessCount);
        navigate('/admin_dashboard');
      } else {
        setError('Invalid email or password');
      }
      }catch (error) {
        console.error('Error fetching admin data:', error);
        setIsAuthenticated(false);
        setError('Please try again');
      }
    };

    fetchData();
  }, [navigate]);

  if (!adminData) {
    return <div>Loading...</div>;
  }

  return (
    <div style={styles.body}>
      <h2>Welcome, {adminData.name}</h2>
      <p style={styles.subheading}>Admin Email: {adminData.email}</p>
      <a href="/logout" style={styles.logout}>Logout</a>

      <div style={styles.dashboardContainer}>
        <Card title="Tours" count={tourCount} link="/manage_tours" />
        <Card title="Bookings" count={bookingCount} link="/view_booking" />
        <Card title="Payments" count={paymentCount} link="/verify_payment" />
        <Card title="Feedback" count={feedbackCount} link="/feedback_management" />
        <Card title="Users" count={userCount} link="/user_management" />
        <Card title="Business Accounts" count={businessCount} link="/business_management" />
      </div>
    </div>
  );
}

const Card = ({ title, count, link }) => (
  <div style={styles.card}>
    <h3>{title}</h3>
    <p>Total: {count}</p>
    <a href={link}>Manage {title}</a>
  </div>
);

const styles = {
  body: {
    fontFamily: 'Arial',
    padding: '20px',
    backgroundColor: '#f4f4f4'
  },
  subheading: {
    marginBottom: '20px',
    color: '#555'
  },
  logout: {
    float: 'right',
    marginTop: '-60px',
    textDecoration: 'none',
    color: '#007BFF',
    fontWeight: 'bold'
  },
  dashboardContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '20px'
  },
  card: {
    backgroundColor: '#fff',
    border: '1px solid #ccc',
    padding: '20px',
    borderRadius: '10px',
    width: '250px',
    boxShadow: '2px 2px 10px rgba(0,0,0,0.1)'
  }
};
