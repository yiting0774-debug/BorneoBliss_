import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaFileInvoiceDollar, FaRegCalendarCheck } from "react-icons/fa";
import Footer from "../components/footer";

export default function PaymentHistory() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [payments, setPayments] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await axios.get("http://localhost:5174/user/profile", {
          withCredentials: true,
        });
        if (response.data.success) {
          setPayments(response.data.payments );
        }
      } catch (error) {
        console.error("Error fetching payments:", error);
      }
    };

    fetchPayments();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateStr).toLocaleDateString("en-MY", options);
  };

  const statusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      case "paid":
      case "approved":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 py-12 px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm text-purple-700 hover:text-purple-900 transition"
        >
          <FaArrowLeft className="text-base" />
          {t("back")}
        </button>

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-10 text-purple-800">
          {t("Payment History")}
        </h1>

        {/* No Payments */}
        {!Array.isArray(payments) || payments.length === 0 ? ( 
         <p className="text-center text-gray-500 text-lg">{t("No Payments")}</p>
        ) : (
          <>
            {/* Grid of Payment Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {payments.slice(0, visibleCount).map((payment) => (
                <div
                  key={payment.payment_id}
                  className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-semibold text-purple-700 flex items-center gap-2">
                      <FaFileInvoiceDollar /> #{payment.payment_id}
                    </h2>
                    <span
                      className={`px-3 py-1 text-sm rounded-full font-medium ${statusColor(
                        payment.status
                      )}`}
                    >
                      {payment.status || "-"}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm text-gray-700">
                    <p>
                      <strong>{t("Booking ID")}:</strong> {payment.booking_id}
                    </p>
                    <p>
                      <strong>{t("Amount")}:</strong>{" "}
                      RM{" "}
                      {isNaN(Number(payment.amount))
                        ? "-"
                        : Number(payment.amount).toFixed(2)}
                    </p>
                    <p>
                      <strong>
                      {t("Transaction Date")}:</strong>{" "}
                      {formatDate(payment.transaction_date)}
                    </p>
                    <p>
                      <strong>{t("Proof")}:</strong>{" "}
                      {payment.payment_proof ? (
                        <a
                          href={payment.payment_proof}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-600 hover:underline"
                        >
                          {t("View Proof")}
                        </a>
                      ) : (
                        "-"
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Show More Button */}
            {payments.length > visibleCount && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                  className="px-5 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  {t("view_all")}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <Footer bare />
    </>
  );
}
