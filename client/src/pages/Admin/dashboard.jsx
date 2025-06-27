import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';

export default function AdminDashboard() {
  const [adminData, setAdminData] = useState(null);
  const [stats, setStats] = useState({
    tourCount: 0,
    bookingCount: 0,
    paymentCount: 0,
    feedbackCount: 0,
    userCount: 0,
    businessCount: 0,
  });
  const [paymentTotals, setPaymentTotals] = useState({
    paid: 0,
    pending: 0,
    failed: 0,
  });
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get('http://localhost:5174/admin/dashboard', {
          withCredentials: true,
        });

        if (response.data?.success && response.data?.admin) {
          const {
            admin,
            tourCount,
            bookingCount,
            paymentCount,
            feedbackCount,
            userCount,
            businessCount,
            paymentTotals,
          } = response.data;

          setAdminData(admin);
          setStats({
            tourCount,
            bookingCount,
            paymentCount,
            feedbackCount,
            userCount,
            businessCount,
          });
          setPaymentTotals(paymentTotals || { paid: 0, pending: 0, failed: 0 });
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

  if (error) return <p className="text-red-600 p-6 text-sm">{error}</p>;
  if (!adminData) return <div className="p-6 text-sm text-gray-500">Loading...</div>;

  const formatRM = (value) =>
    new Intl.NumberFormat('en-MY', { style: 'currency', currency: 'MYR' }).format(value);

  const paymentsOverview = [
    { name: 'Paid', value: paymentTotals.paid },
    { name: 'Pending', value: paymentTotals.pending },
    { name: 'Failed', value: paymentTotals.failed },
  ];

  const userData = [
    { name: 'Normal Users', value: stats.userCount },
    { name: 'Business Accounts', value: stats.businessCount },
  ];

  const pieColors = ['#3b82f6', '#10b981'];

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-50 to-white text-gray-900 font-sans px-4 md:px-10 py-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, {adminData.name} 👋</p>
        </div>
        <a
          href="/logout"
          className="mt-4 md:mt-0 inline-block text-sm text-white bg-red-500 px-4 py-2 rounded-md shadow hover:bg-red-600 transition"
        >
          Logout
        </a>
      </header>

      {/* Charts */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Payments Overview */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Payments Overview</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={paymentsOverview}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={formatRM} />
              <Tooltip formatter={(value) => formatRM(value)} />
              <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">User Composition</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={userData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
                dataKey="value"
              >
                {userData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard label="Admins" value={1} link="/admin/management" icon="🛡️" />
        <StatCard label="Tours" value={stats.tourCount} link="/manage_tour" icon="🗺️" />
        <StatCard label="Bookings" value={stats.bookingCount} link="/view_booking" icon="📅" />
        <StatCard label="Payments" value={stats.paymentCount} link="/verify_payment" icon="💳" />
        <StatCard label="Feedback" value={stats.feedbackCount} link="/feedback_management" icon="💬" />
        <StatCard label="Users" value={stats.userCount} link="/user_management" icon="👤" />
        <StatCard label="Business Accounts" value={stats.businessCount} link="/business/management" icon="🏢" />
      </section>
    </div>
  );
}

function StatCard({ label, value, link, icon }) {
  return (
    <a
      href={link}
      className="flex flex-col justify-between border border-gray-100 bg-white rounded-2xl p-5 hover:shadow-md transition-all duration-200"
    >
      <div className="flex items-center gap-2 text-gray-500 mb-1 text-sm">
        <span>{icon}</span>
        <span>{label}</span>
      </div>
      <div className="text-3xl font-semibold text-gray-800">{value}</div>
      <div className="text-sm text-blue-600 mt-2 hover:underline">Manage {label}</div>
    </a>
  );
}
