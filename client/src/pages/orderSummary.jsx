import React from "react";
import Header from "../components/header";
import Footer from "../components/footer";

export default function OrderSummaryPage() {
  // Example mock data
  const order = {
    id: '123564',
    tourTitle: '3 Days 2 Nights Kuching Tour',
    date: 'Mon, 07 Apr 2025 • 7:00 am',
    participants: '1 Adult',
    name: 'Unknown',
    email: 'user@gmail.com',
    phone: '+60124563789',
  };

  return (
    <>
        <Header variant="register" />

        <div className="p-6 max-w-4xl mx-auto text-gray-800">
        <h1 className="text-2xl font-semibold mb-2">Thank you for your purchase.</h1>
        <p className="mb-6 text-gray-600">Your order has been successfully completed.</p>

        <div className="mb-4">
            <p className="font-semibold">Order ID: {order.id}</p>
        </div>

        <div className="mb-6 border rounded-md p-4">
            <h2 className="font-bold mb-2 text-lg">Order Summary</h2>
            <div className="flex items-center space-x-4">
            <div className="w-24 h-24 bg-gray-200 rounded" />
            <div>
                <p className="font-semibold">{order.tourTitle}</p>
                <p className="text-sm text-gray-600">👤 {order.participants}</p>
                <p className="text-sm text-gray-600">📅 {order.date}</p>
            </div>
            </div>
        </div>

        <div className="mb-6">
            <h2 className="font-bold mb-2 text-lg">Contact Information</h2>
            <p><span className="font-medium">Name:</span> {order.name}</p>
            <p><span className="font-medium">Email:</span> {order.email}</p>
            <p><span className="font-medium">Phone:</span> {order.phone}</p>
        </div>

        <button
            className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
            onClick={() => window.location.href = '/'}
        >
            Return to Home Page →
        </button>
        </div>

        <Footer />
    </>
  );
}