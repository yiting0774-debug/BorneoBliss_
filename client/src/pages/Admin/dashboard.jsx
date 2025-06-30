import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Loading from '../../components/loading';
import { useTranslation } from 'react-i18next';

export default function AdminDashboard() {
  const { t } = useTranslation();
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
    return <div>{t("mssg.no_admin")}</div>;
  }

  return (
    <div className="font-sans p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h2 className="text-2xl font-bold">{t("welcome")}, {adminData.name}</h2>
          <p className="text-gray-600">{t("admin.mail")}: {adminData.email}</p>
        </div>
        <a href="/logout" className="text-blue-600 font-semibold hover:underline">{t("logout").toUpperCase()}</a>
      </div>
        <div className="flex flex-wrap gap-5">
          <Card titleKey="admin" count={adminCount} link="/admin/management" />
          <Card titleKey="tour" count={tourCount} link="/manage_tour" />
          <Card titleKey="packages" count={packageCount} link="/manage_packages" />
          <Card titleKey="book" count={bookingCount} link="/view_booking" />
          <Card titleKey="payment" count={paymentCount} link="/verify_payment" />
          <Card titleKey="feedback" count={feedbackCount} link="/feedback_management" />
          <Card titleKey="user" count={userCount} link="/user_management" />
          <Card titleKey="ba" count={businessCount} link="/business/management" />
        </div>
    </div>
  );
}

function Card({ titleKey, count, link }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white border border-gray-300 p-5 rounded-lg shadow-md w-64">
      <h3 className="text-xl font-semibold mb-2">{t(`admin.${titleKey}`)}</h3>
      <p className="text-gray-700 mb-3">{t("admin.total")}: {count}</p>
      <a href={link} className="text-blue-500 hover:underline">
        {t(`admin.manage_${titleKey}`)}
      </a>
    </div>
  );
}
