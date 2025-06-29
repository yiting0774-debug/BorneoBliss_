import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
<<<<<<< Updated upstream
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
=======
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';
>>>>>>> Stashed changes

export default function AdminDashboard() {
  const [adminData, setAdminData] = useState(null);
  const [stats, setStats] = useState({
    tourCount: 0,
    bookingCount: 0,
    paymentCount: 0,
    feedbackCount: 0,
    userCount: 0,
    businessCount: 0,
<<<<<<< Updated upstream
    packageCount: 0,
    discountCount: 0,
  });
  const [paymentTotals, setPaymentTotals] = useState({
    paid: 0,
    pending: 0,
    failed: 0,
=======
>>>>>>> Stashed changes
  });
  const [error, setError] = useState('');
  const [chartData, setChartData] = useState([]);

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
<<<<<<< Updated upstream
            packageCount,
            discountCount,
            paymentTotals,
=======
            trends, // Optional if your backend sends trends
>>>>>>> Stashed changes
          } = response.data;

          setAdminData(admin);
          setStats({
            tourCount,
            bookingCount,
            paymentCount,
            feedbackCount,
            userCount,
            businessCount,
<<<<<<< Updated upstream
            packageCount,
            discountCount,
          });
          setPaymentTotals(paymentTotals || { paid: 0, pending: 0, failed: 0 });
=======
          });

          // Example trend data fallback
          setChartData(trends || [
            { month: 'Jan', bookings: 10, users: 20 },
            { month: 'Feb', bookings: 14, users: 25 },
            { month: 'Mar', bookings: 18, users: 32 },
            { month: 'Apr', bookings: 20, users: 45 },
            { month: 'May', bookings: 16, users: 40 },
            { month: 'Jun', bookings: 22, users: 55 },
          ]);

>>>>>>> Stashed changes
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
<<<<<<< Updated upstream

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
const generateReport = () => {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('Admin Dashboard Report', 14, 20);

  const generalStats = [
    ['Admins', '1'],
    ['Tours', stats.tourCount],
    ['Bookings', stats.bookingCount],
    ['Payments', stats.paymentCount],
    ['Feedback', stats.feedbackCount],
    ['Users', stats.userCount],
    ['Business Accounts', stats.businessCount],
    ['Packages', stats.packageCount],
    ['Discounts', stats.discountCount],
  ];

  const paymentStats = [
    ['Paid', formatRM(paymentTotals.paid)],
    ['Pending', formatRM(paymentTotals.pending)],
    ['Failed', formatRM(paymentTotals.failed)],
  ];

  // General Stats Table
  doc.autoTable({
    startY: 30,
    head: [['Category', 'Value']],
    body: generalStats,
    theme: 'grid',
  });

  // Payment Stats Table
  doc.autoTable({
    startY: doc.lastAutoTable.finalY + 10,
    head: [['Payment Status', 'Amount']],
    body: paymentStats,
    theme: 'striped',
  });

  doc.save('admin_dashboard_report.pdf');
};

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-50 to-white text-gray-900 font-sans px-4 md:px-10 py-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, {adminData.name} 👋</p>
        </div>
        <button
  onClick={generateReport}
  className="mt-4 md:mt-0 inline-block text-sm text-white bg-blue-600 px-4 py-2 rounded-md shadow hover:bg-blue-700 transition"
>
  Download Report
</button>
        <a
          href="/logout"
          className="mt-4 md:mt-0 inline-block text-sm text-white bg-red-500 px-4 py-2 rounded-md shadow hover:bg-red-600 transition"
        >
=======

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans p-8">
      <header className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, {adminData.name}</p>
        </div>
        <a href="/logout" className="text-sm text-blue-600 hover:underline">
>>>>>>> Stashed changes
          Logout
        </a>
      </header>

<<<<<<< Updated upstream
      {/* Charts */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      {/* Payments Overview */}
<div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 ease-in-out">
  <div className="mb-5 flex items-center justify-between flex-wrap gap-2">
    <h2 className="text-lg font-semibold text-gray-800">Payments Overview</h2>
    <div className="flex space-x-4 text-sm text-gray-600">
      <span className="flex items-center gap-1">
        <span className="w-3 h-3 rounded-full bg-[#22c55e]"></span> Paid
      </span>
      <span className="flex items-center gap-1">
        <span className="w-3 h-3 rounded-full bg-[#fbbf24]"></span> Pending
      </span>
      <span className="flex items-center gap-1">
        <span className="w-3 h-3 rounded-full bg-[#ef4444]"></span> Failed
      </span>
    </div>
  </div>

  <ResponsiveContainer width="100%" height={280}>
    <BarChart
      data={paymentsOverview}
      barCategoryGap={20}
      margin={{ top: 10, right: 20, left: 30, bottom: 20 }} // 🟢 Important fix
    >
      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
      <XAxis dataKey="name" tick={{ fontSize: 13, fill: '#6b7280' }} />
      <YAxis
        tickFormatter={formatRM}
        tick={{ fontSize: 13, fill: '#6b7280' }}
        axisLine={false}
        tickLine={false}
      />
      <Tooltip
        formatter={(value, name) => [formatRM(value), name]}
        contentStyle={{
          borderRadius: '10px',
          backgroundColor: '#f9fafb',
          border: '1px solid #e5e7eb',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
        }}
        labelStyle={{ fontWeight: 600, color: '#374151' }}
        itemStyle={{ color: '#4b5563' }}
        cursor={{ fill: 'rgba(0, 0, 0, 0.04)' }}
      />
      <Bar
        dataKey="value"
        radius={[10, 10, 0, 0]}
        isAnimationActive
        animationDuration={1000}
        barSize={40}
      >
        {paymentsOverview.map((entry, index) => (
          <Cell
            key={`cell-${index}`}
            fill={
              entry.name === 'Paid'
                ? '#22c55e'
                : entry.name === 'Pending'
                ? '#fbbf24'
                : '#ef4444'
            }
          />
        ))}
      </Bar>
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
=======
      {/* Performance Charts Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {/* Booking Trends */}
        <div className="border rounded-lg p-5 shadow-sm">
          <h2 className="text-lg font-semibold mb-3">Booking Trends</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* User Growth */}
        <div className="border rounded-lg p-5 shadow-sm">
          <h2 className="text-lg font-semibold mb-3">User Growth</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#10b981" />
            </BarChart>
>>>>>>> Stashed changes
          </ResponsiveContainer>
        </div>
      </section>

<<<<<<< Updated upstream
      {/* Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard label="Admins" value={1} link="/admin/management" icon="🛡️" />
        <StatCard label="Tours" value={stats.tourCount} link="/manage_tour" icon="🗺️" />
        <StatCard label="Bookings" value={stats.bookingCount} link="/view_booking" icon="📅" />
        <StatCard label="Payments" value={stats.paymentCount} link="/verify_payment" icon="💳" />
        <StatCard label="Feedback" value={stats.feedbackCount} link="/feedback_management" icon="💬" />
        <StatCard label="Users" value={stats.userCount} link="/user_management" icon="👤" />
        <StatCard label="Business Accounts" value={stats.businessCount} link="/business/management" icon="🏢" />
        <StatCard label="Packages" value={stats.packageCount} link="/manage_package" icon="🎁" />
        <StatCard label="Discount" value={stats.discountCount} link="/ManageDiscount" icon="🪙" />
=======
      {/* Stat Cards Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard label="Admins" value={1} link="/admin/management" />
        <StatCard label="Tours" value={stats.tourCount} link="/manage_tour" />
        <StatCard label="Bookings" value={stats.bookingCount} link="/view_booking" />
        <StatCard label="Payments" value={stats.paymentCount} link="/verify_payment" />
        <StatCard label="Feedback" value={stats.feedbackCount} link="/feedback_management" />
        <StatCard label="Users" value={stats.userCount} link="/user_management" />
        <StatCard label="Business Accounts" value={stats.businessCount} link="/business/management" />
>>>>>>> Stashed changes
      </section>
    </div>
  );
}

<<<<<<< Updated upstream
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
=======
function StatCard({ label, value, link }) {
  return (
    <a
      href={link}
      className="border border-gray-200 rounded-lg p-5 hover:shadow-sm transition-shadow"
    >
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-2xl font-medium mt-1 mb-2">{value}</div>
      <div className="text-xs text-blue-600 hover:underline">Manage {label}</div>
>>>>>>> Stashed changes
    </a>
  );
}
