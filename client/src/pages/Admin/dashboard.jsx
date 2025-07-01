// AdminDashboard.jsx
import React, { useEffect, useState, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LabelList,
} from "recharts";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import axios from "axios";
import Loading from "../../components/loading";

export default function AdminDashboard() {
  const [adminData, setAdminData] = useState(null);
  const [stats, setStats] = useState({
    adminCount: 0,
    tourCount: 0,
    bookingCount: 0,
    paymentCount: 0,
    feedbackCount: 0,
    userCount: 0,
    businessCount: 0,
    packageCount: 0,
    discountCount: 0,
  });
  const [paymentTotals, setPaymentTotals] = useState({
    paid: 0,
    pending: 0,
    failed: 0,
  });
  const [error, setError] = useState("");
  const [paymentsOverview, setPaymentsOverview] = useState([]);

  const chartRef = useRef(null);
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await axios.get(
          "http://localhost:5174/admin/dashboard",
          {
            withCredentials: true,
          }
        );

        if (response.data?.success && response.data?.admin) {
          const {
            adminCount,
            tourCount,
            bookingCount,
            paymentCount,
            feedbackCount,
            userCount,
            businessCount,
            packageCount,
            discountCount,
            paymentTotals,
          } = response.data;

          setAdminData(response.data.admin);
          setStats({
            adminCount,
            tourCount,
            bookingCount,
            paymentCount,
            feedbackCount,
            userCount,
            businessCount,
            packageCount,
            discountCount,
          });

          const paid = paymentTotals?.paid || 0;
          const pending = paymentTotals?.pending || 0;
          const failed = paymentTotals?.failed || 0;

          const isAllZero = paid === 0 && pending === 0 && failed === 0;

          const fakeData = [
            { name: "Paid", value: 4 },
            { name: "Pending", value: 5 },
            { name: "Failed", value: 2 },
          ];

          const realData = [
            { name: "Paid", value: paid },
            { name: "Pending", value: pending },
            { name: "Failed", value: failed },
          ];

          setPaymentTotals(paymentTotals || { paid: 0, pending: 0, failed: 0 });
          setPaymentsOverview(isAllZero ? fakeData : realData);
        } else {
          setError("Invalid admin data received.");
        }
      } catch {
        setError("Failed to load admin data. Please login.");
      }
    }

    fetchData();
  }, []);

  const formatRM = (value) =>
    new Intl.NumberFormat("en-MY", {
      style: "currency",
      currency: "MYR",
    }).format(value);

  const userData = [
    { name: "Normal Users", value: stats.userCount },
    { name: "Business Accounts", value: stats.businessCount },
  ];

  const pieColors = ["#3b82f6", "#10b981"];
  const barColors = {
    Paid: "#22c55e",
    Pending: "#fbbf24",
    Failed: "#ef4444",
  };

  const generateReport = async () => {
    try {
      const doc = new jsPDF({ orientation: "portrait", unit: "mm" });
      doc.setFontSize(18);
      doc.setTextColor(40);
      doc.setFont("helvetica", "bold");
      doc.text("Admin Dashboard Report", 105, 15, { align: "center" });
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 22, {
        align: "center",
      });
      doc.setFontSize(12);
      doc.text(`Admin: ${adminData.name}`, 20, 30);

      const tempDiv = document.createElement("div");
      tempDiv.style.position = "absolute";
      tempDiv.style.left = "-9999px";
      tempDiv.style.backgroundColor = "#ffffff";
      tempDiv.style.padding = "20px";
      tempDiv.style.width = "800px";

      const barChartClone = document
        .querySelector(".recharts-wrapper")
        .cloneNode(true);
      const pieChartClone = document
        .querySelector(".recharts-legend-wrapper")
        .parentElement.cloneNode(true);

      barChartClone.querySelectorAll("*").forEach((el) => {
        if (el.style && el.style.color && el.style.color.includes("oklch")) {
          el.style.color = "#000000";
        }
      });
      pieChartClone.querySelectorAll("*").forEach((el) => {
        if (el.style && el.style.color && el.style.color.includes("oklch")) {
          el.style.color = "#000000";
        }
      });

      tempDiv.appendChild(barChartClone);
      tempDiv.appendChild(pieChartClone);
      document.body.appendChild(tempDiv);

      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        logging: true,
        useCORS: true,
        backgroundColor: "#ffffff",
        ignoreElements: (el) =>
          el.classList?.contains("recharts-tooltip-wrapper"),
      });

      document.body.removeChild(tempDiv);

      const imgData = canvas.toDataURL("image/png", 1.0);
      const pageWidth = doc.internal.pageSize.getWidth();
      const imgProps = doc.getImageProperties(imgData);
      const imgHeight = (imgProps.height * pageWidth) / imgProps.width;

      doc.addImage(imgData, "PNG", 10, 35, pageWidth - 20, imgHeight);
      doc.setFontSize(14);
      doc.text("Statistics Summary", 20, imgHeight + 50);
      doc.setFontSize(10);

      let yPosition = imgHeight + 60;
      Object.entries(stats).forEach(([key, value]) => {
        const label = key
          .replace(/([A-Z])/g, " $1")
          .replace(/^./, (str) => str.toUpperCase());
        doc.text(`${label}: ${value}`, 20, yPosition);
        yPosition += 7;
      });

      doc.save(
        `Admin_Dashboard_Report_${new Date().toISOString().slice(0, 10)}.pdf`
      );
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("PDF export failed. See console for details.");
    }
  };

  if (error) return <p className="text-red-600 p-6 text-sm">{error}</p>;
  if (!adminData) return <Loading />;

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-50 to-white text-gray-900 font-sans px-4 md:px-10 py-8">
      <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            Welcome back, {adminData.name} 👋
          </p>
        </div>
        <div className="flex items-center gap-2 mt-4 md:mt-0">
          <button
            onClick={generateReport}
            className="text-sm text-white bg-blue-600 px-4 py-2 rounded-md shadow hover:bg-blue-700 transition"
          >
            Download Report
          </button>
          <a
            href="/logout"
            className="text-sm text-white bg-red-500 px-4 py-2 rounded-md shadow hover:bg-red-600 transition"
          >
            Logout
          </a>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            Payments Overview
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={paymentsOverview}
              barCategoryGap={30}
              margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#6b7280" }} />
              <YAxis hide /> {/* Hides number scale */}
              <Tooltip
                formatter={(value, name, props) => {
                  const total = paymentsOverview.reduce(
                    (sum, entry) => sum + entry.value,
                    0
                  );
                  const percent =
                    total > 0 ? ((value / total) * 100).toFixed(1) + "%" : "0%";
                  return [percent, name];
                }}
                contentStyle={{
                  backgroundColor: "#f9fafb",
                  border: "1px solid #e5e7eb",
                }}
              />
              <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={40}>
                {paymentsOverview.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={barColors[entry.name]} />
                ))}
                <LabelList
                  dataKey="value"
                  position="top"
                  content={({ value }) => {
                    const total = paymentsOverview.reduce(
                      (sum, entry) => sum + entry.value,
                      0
                    );
                    const percent =
                      total > 0 ? ((value / total) * 100).toFixed(1) + "%" : "";
                    return (
                      <text x="0" y="0" fill="#000" dy={-10}>
                        {percent}
                      </text>
                    );
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">
            User Composition
          </h2>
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
                  <Cell
                    key={`cell-${index}`}
                    fill={pieColors[index % pieColors.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          "Admins",
          "Tours",
          "Bookings",
          "Payments",
          "Feedback",
          "Users",
          "Business Accounts",
          "Packages",
          "Discount",
        ].map((label, i) => {
          const icons = ["🛡️", "🗘️", "📅", "💳", "💬", "👤", "🏢", "🏱", "🪙"];
          const links = [
            "/admin/management",
            "/manage_tour",
            "/view_booking",
            "/verify_payment",
            "/feedback_management",
            "/user_management",
            "/business/management",
            "/manage_packages",
            "/ManageDiscount",
          ];
          const values = [
            stats.adminCount,
            stats.tourCount,
            stats.bookingCount,
            stats.paymentCount,
            stats.feedbackCount,
            stats.userCount,
            stats.businessCount,
            stats.packageCount,
            stats.discountCount,
          ];
          return (
            <StatCard
              key={label}
              label={label}
              value={values[i]}
              link={links[i]}
              icon={icons[i]}
            />
          );
        })}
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
      <div className="text-sm text-blue-600 mt-2 hover:underline">
        Manage {label}
      </div>
    </a>
  );
}
