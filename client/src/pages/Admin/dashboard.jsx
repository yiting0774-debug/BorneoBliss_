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
          setPaymentTotals(paymentTotals || { paid: 0, pending: 0, failed: 0 });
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

  const paymentsOverview = [
    { name: "Paid", value: paymentTotals.paid },
    { name: "Pending", value: paymentTotals.pending },
    { name: "Failed", value: paymentTotals.failed },
  ];

  const userData = [
    { name: "Normal Users", value: stats.userCount },
    { name: "Business Accounts", value: stats.businessCount },
  ];

  const pieColors = ["#3b82f6", "#10b981"];
  const generateReport = async () => {
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
      });

      // Add title
      doc.setFontSize(18);
      doc.setTextColor(40);
      doc.setFont("helvetica", "bold");
      doc.text("Admin Dashboard Report", 105, 15, { align: "center" });

      // Add date
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 22, {
        align: "center",
      });

      // Add admin info
      doc.setFontSize(12);
      doc.text(`Admin: ${adminData.name}`, 20, 30);

      // Create a temporary div with simplified charts for PDF export
      const tempDiv = document.createElement("div");
      tempDiv.style.position = "absolute";
      tempDiv.style.left = "-9999px";
      tempDiv.style.backgroundColor = "#ffffff";
      tempDiv.style.padding = "20px";
      tempDiv.style.width = "800px";

      // Clone the charts with simplified styling
      const barChartClone = document
        .querySelector(".recharts-wrapper")
        .cloneNode(true);
      const pieChartClone = document
        .querySelector(".recharts-legend-wrapper")
        .parentElement.cloneNode(true);

      // Remove unsupported color functions
      barChartClone.querySelectorAll("*").forEach((el) => {
        if (el.style && el.style.color && el.style.color.includes("oklch")) {
          el.style.color = "#000000"; // Fallback to black
        }
      });

      pieChartClone.querySelectorAll("*").forEach((el) => {
        if (el.style && el.style.color && el.style.color.includes("oklch")) {
          el.style.color = "#000000"; // Fallback to black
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
        ignoreElements: (element) => {
          // Ignore elements that might cause issues
          return element.classList?.contains("recharts-tooltip-wrapper");
        },
      });

      document.body.removeChild(tempDiv);

      const imgData = canvas.toDataURL("image/png", 1.0);
      const pageWidth = doc.internal.pageSize.getWidth();
      const imgProps = doc.getImageProperties(imgData);
      const imgHeight = (imgProps.height * pageWidth) / imgProps.width;

      // Add charts to PDF
      doc.addImage(
        imgData,
        "PNG",
        10, // x
        35, // y
        pageWidth - 20, // width
        imgHeight // height
      );

      // Add stats section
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

      // Save the PDF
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

      {/* Charts */}
      <section
        ref={chartRef}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
        style={{ backgroundColor: "#ffffff" }}
      >
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 ease-in-out">
          <div className="mb-5 flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-lg font-semibold text-gray-800">
              Payments Overview
            </h2>
            <div className="flex space-x-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-[#22c55e]"></span> Paid
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-[#fbbf24]"></span>{" "}
                Pending
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-full bg-[#ef4444]"></span>{" "}
                Failed
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={paymentsOverview}
              barCategoryGap={20}
              margin={{ top: 10, right: 20, left: 30, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 13, fill: "#6b7280" }} />
              <YAxis
                tickFormatter={formatRM}
                tick={{ fontSize: 13, fill: "#6b7280" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                formatter={(value, name) => [formatRM(value), name]}
                contentStyle={{
                  borderRadius: "10px",
                  backgroundColor: "#f9fafb",
                  border: "1px solid #e5e7eb",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
                }}
                labelStyle={{ fontWeight: 600, color: "#374151" }}
                itemStyle={{ color: "#4b5563" }}
                cursor={{ fill: "rgba(0, 0, 0, 0.04)" }}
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
                      entry.name === "Paid"
                        ? "#22c55e"
                        : entry.name === "Pending"
                        ? "#fbbf24"
                        : "#ef4444"
                    }
                  />
                ))}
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

      {/* Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard
          label="Admins"
          value={stats.adminCount}
          link="/admin/management"
          icon="🛡️"
        />
        <StatCard
          label="Tours"
          value={stats.tourCount}
          link="/manage_tour"
          icon="🗺️"
        />
        <StatCard
          label="Bookings"
          value={stats.bookingCount}
          link="/view_booking"
          icon="📅"
        />
        <StatCard
          label="Payments"
          value={stats.paymentCount}
          link="/verify_payment"
          icon="💳"
        />
        <StatCard
          label="Feedback"
          value={stats.feedbackCount}
          link="/feedback_management"
          icon="💬"
        />
        <StatCard
          label="Users"
          value={stats.userCount}
          link="/user_management"
          icon="👤"
        />
        <StatCard
          label="Business Accounts"
          value={stats.businessCount}
          link="/business/management"
          icon="🏢"
        />
        <StatCard
          label="Packages"
          value={stats.packageCount}
          link="/manage_packages"
          icon="🎁"
        />
        <StatCard
          label="Discount"
          value={stats.discountCount}
          link="/ManageDiscount"
          icon="🪙"
        />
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
