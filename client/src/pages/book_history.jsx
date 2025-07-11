import React, { useEffect, useState } from "react";
import axios from "axios";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import {
  FaRegCalendarAlt,
  FaRegClipboard,
  FaUserShield,
  FaTicketAlt,
  FaPlaneArrival,
  FaPlaneDeparture,
  FaSearchPlus,
  FaArrowLeft,
} from "react-icons/fa";
import Footer from "../components/footer";

export default function BookingHistory() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);

    useEffect(() => {
    const fetchUserBookings = async () => {
        try {
        const response = await axios.get("http://localhost:5174/user/profile", {
            withCredentials: true,
        });
        if (response.data.success) {
            setBookings(response.data.bookings || []);
        }
        } catch (error) {
        console.error("Error fetching user bookings:", error);
        }
    };

    fetchUserBookings();
    }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateStr).toLocaleDateString("en-MY", options);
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
            {t("order.bookingHistory")}
        </h1>

        {/* No bookings */}
        {bookings.length === 0 ? (
            <p className="text-center text-gray-500 text-lg">
            {t("order.noBookings")}
            </p>
        ) : (
            <>
            {/* Grid of Booking Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {bookings.slice(0, visibleCount).map((booking) => (
                <div
                    key={booking.booking_id}
                    className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300"
                >
                    <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-semibold text-purple-700 flex items-center gap-2">
                        <FaRegClipboard /> #{booking.booking_id}
                    </h2>
                    <span
                        className={`px-3 py-1 text-sm rounded-full font-medium ${
                        booking.status === "paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                        {booking.status}
                    </span>
                    </div>

                    <div className="space-y-2 text-sm text-gray-700">
                    <p>
                        <strong>{t("order.type")}:</strong> {booking.bookable_type}
                    </p>
                    <p>
                        <strong>{t("order.name")}:</strong> {booking.resource_name}
                    </p>
                                        <p>
                        {t("order.bulkOrder")}:{" "}
                        {booking.bulk_order ? t("order.yes") : t("order.no")}
                    </p>
                    <p>
                        <FaTicketAlt className="inline-block mr-1" />
                        {t("order.tickets")}: {booking.ticket_count}
                    </p>
                    <p>
                        <FaRegCalendarAlt className="inline-block mr-1" />
                        {t("order.date")}: {formatDate(booking.booking_date)}
                    </p>
                    <p>
                        <FaPlaneArrival className="inline-block mr-1" />
                        {t("order.checkIn")}: {formatDate(booking.check_in_date)}
                    </p>
                    <p>
                        <FaPlaneDeparture className="inline-block mr-1" />
                        {t("order.checkOut")}: {formatDate(booking.check_out_date)}
                    </p>
                    {booking.admin_name && (
                        <p>
                        <FaUserShield className="inline-block mr-1" />
                        {t("order.handledBy")}: {booking.admin_name}
                        </p>
                    )}
                    </div>

                    {/* View Details Link */}
                    {/* <a
                    href={`${window.location.origin}/order_summary?booking_id=${booking.booking_id}&bookable_type=${booking.bookable_type}`}
                    className="mt-4 inline-flex items-center gap-2 text-purple-600 font-medium hover:underline transition"
                    >
                    <FaSearchPlus /> {t("order.viewDetails")}
                    </a> */}
                </div>
                ))}
            </div>

            {/* Show More Button */}
            {bookings.length > visibleCount && (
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