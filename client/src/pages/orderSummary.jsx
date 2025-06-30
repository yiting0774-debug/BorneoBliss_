import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Header from "../components/header";
import Footer from "../components/footer";
import Imgplaceholder from "../assets/empty.webp";

export default function OrderSummaryPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking_id =
    location?.state?.booking_id ||
    new URLSearchParams(window.location.search).get("booking_id");

  const contact_name =
    location?.state?.contact_name || localStorage.getItem("contact_name") || "N/A";
  const contact_email =
    location?.state?.contact_email || localStorage.getItem("contact_email") || "N/A";
  const contact_phone =
    location?.state?.contact_phone || localStorage.getItem("contact_phone") || "N/A";

  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!booking_id) {
      setError("Missing booking ID.");
      return;
    }

    if (location?.state?.contact_name) {
      localStorage.setItem("contact_name", location.state.contact_name);
      localStorage.setItem("contact_email", location.state.contact_email);
      localStorage.setItem("contact_phone", location.state.contact_phone);
    }

    axios
      .get(`http://localhost:5174/payment_confirmation?booking_id=${booking_id}`, {
        withCredentials: true,
      })
      .then((res) => {
        if (res.data.success) {
            console.log("Fetched booking:", res.data.booking);
          setOrder(res.data.booking);
        } else {
          setError(res.data.message || "Order not found.");
        }
      })
      .catch(() => setError("Failed to load order details."));
  }, [booking_id, location?.state]);

  

  const getImageUrl = (filename) => {
    return filename
    //   ? 
    =
      `http://localhost:5174/src/assets/uploads/${filename}`
    //   : Imgplaceholder;
  };

  if (error) {
    return (
      <>
        <Header variant="register" />
        <div className="p-6 max-w-4xl mx-auto text-red-600 text-center">
          <p className="text-lg font-semibold">{error}</p>
          <button
            className="mt-4 bg-black text-white px-4 py-2 rounded"
            onClick={() => navigate("/")}
          >
            Go Back to Home
          </button>
        </div>
        <Footer />
      </>
    );
  }

  if (!order) {
    return (
      <>
        <Header variant="register" />
        <div className="p-6 max-w-4xl mx-auto text-center text-gray-600">
          Loading order summary...
        </div>
        <Footer />
      </>
    );
  }

  const total = order.total_cost ?? order.ticket_count * order.tour_price;

  return (
    <>
      <Header variant="register" />

      <div className="p-6 max-w-4xl mx-auto text-gray-800">
        <h1 className="text-2xl font-semibold mb-2">Thank you for your purchase.</h1>
        <p className="mb-6 text-gray-600">Your order has been successfully completed.</p>

        <div className="mb-4">
          <p className="font-semibold">
            Booking ID: {String(booking_id).padStart(4, "0")}
          </p>
        </div>

        <div className="mb-6 border rounded-md p-4">
          <h2 className="font-bold mb-2 text-lg">Order Summary</h2>
          <div className="flex items-center space-x-4">
            <img
              src={getImageUrl(order.image)}
              alt={order.tour_name}
              className="w-24 h-24 object-cover rounded"
            />
            <div>
              <p className="font-semibold">{order.tour_name}</p>
              <p className="text-sm text-gray-600">
                👤 {order.ticket_count} {order.ticket_count > 1 ? "Adults" : "Adult"}
              </p>
              <p className="text-sm text-gray-600">
                📅{" "}
                {new Date(order.check_in_date).toLocaleDateString()} to{" "}
                {new Date(order.check_out_date).toLocaleDateString()}
              </p>
              <p className="text-sm text-gray-600">
                💰 RM {Number(total).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-bold mb-2 text-lg">Contact Information</h2>
          <p><span className="font-medium">Name:</span> {contact_name}</p>
          <p><span className="font-medium">Email:</span> {contact_email}</p>
          <p><span className="font-medium">Phone:</span> {contact_phone}</p>
        </div>

        <button
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
          onClick={() => {
            localStorage.removeItem("contact_name");
            localStorage.removeItem("contact_email");
            localStorage.removeItem("contact_phone");
            navigate("/");
          }}
        >
          Return to Home Page →
        </button>
      </div>

      <Footer />
    </>
  );
}