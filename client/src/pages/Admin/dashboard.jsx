import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loading from '../../components/loading';

export default function AdminDashboard() {
  const [adminData, setAdminData] = useState(null);
  const [adminCount, setAdminCount] = useState(0);
  const [tourCount, setTourCount] = useState(0);
  const [packageCount, setPackageCount] = useState(0);
  const [bookingCount, setBookingCount] = useState(0);
  const [paymentCount, setPaymentCount] = useState(0);
  const [feedbackCount, setFeedbackCount] = useState(0);
  const [userCount, setUserCount] = useState(0);
  const [businessCount, setBusinessCount] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get('http://localhost:5174/admin/dashboard', {
          withCredentials: true
        });

        if (response.data && response.data.success && response.data.admin) {
          const data = response.data;
          setAdminData(data.admin);
          setAdminCount(data.adminCount);
          setTourCount(data.tourCount);
          setPackageCount(data.packageCount);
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
  }, []);

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (!adminData) {
    // Fallback if no adminData after loading
    return <div>No admin data available.</div>;
  }

  return (
    <div className="font-sans p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold">Welcome, {adminData.name}</h2>
          <p className="text-gray-600">Admin Email: {adminData.email}</p>
        </div>
        <a href="/logout" className="text-blue-600 font-semibold hover:underline">Logout</a>
      </div>
      <div className="flex flex-wrap gap-5">
         <Card title="Admins" count={adminCount} link="/admin/management" />
         <Card title="Tours" count={tourCount} link="/manage_tour" />
         <Card title="Packages" count={packageCount} link="/manage_packages" />
         <Card title="Bookings" count={bookingCount} link="/view_booking" />
         <Card title="Payments" count={paymentCount} link="/verify_payment" />
         <Card title="Feedbacks" count={feedbackCount} link="/feedback_management" />
         <Card title="Users" count={userCount} link="/user_management" />
         <Card title="Business Accounts" count={businessCount} link="/business/management" />
      </div>
    </div>
  );
}

function Card({ title, count, link }) {
  return (
    <div className="bg-white border border-gray-300 p-5 rounded-lg shadow-md w-64">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-700 mb-3">Total: {count}</p>
      <a href={link} className="text-blue-500 hover:underline">
        Manage {title}
      </a>
    </div>
  );
}
