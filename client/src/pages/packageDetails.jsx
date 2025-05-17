import React from "react";
import Header from "../components/header";
import Reviews from "../components/reviews";
import Footer from "../components/footer";

export default function PackageDetails() {
  return (
    <div className="font-sans text-gray-800">
      <Header variant="register" />

      {/* Breadcrumb */}
      <nav className="text-sm py-4 px-6 bg-gray-100">
        <span className="text-gray-500">Deals & Packages &gt;</span>{' '}
        <span className="font-semibold">3D2N Kuching Tour</span>
      </nav>

      {/* Main Section */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Image Area */}
        <div className="bg-gray-200 h-64 flex items-center justify-center">
          <span className="text-gray-600 text-center px-4">
            Ready to embark on your next adventure? Explore our deals now.
          </span>
        </div>

        {/* Tour Info */}
        <div>
          <h2 className="text-2xl font-bold mb-2">3 Days 2 Nights Kuching Tour</h2>
          <div className="mb-2">
            <p className="text-sm line-through text-gray-400">RM910.00</p>
            <p className="text-xl font-semibold text-red-500">RM790.00</p>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <span>Quantity</span>
            <button className="border px-2 py-1">-</button>
            <span>1</span>
            <button className="border px-2 py-1">+</button>
          </div>
          <div className="flex gap-4 mb-2">
            <button className="bg-black text-white px-4 py-2">ADD TO CART</button>
            <button className="border px-4 py-2">❤️</button>
          </div>
          <button className="bg-black text-white px-4 py-2 w-full">BUY NOW</button>
        </div>
      </div>

      {/* Itinerary Section */}
      <div className="p-6">
        {[1, 2, 3, 4, 5].map((step) => (
          <div key={step} className="flex gap-4 mb-6">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center">{step}</div>
              {step < 5 && <div className="w-px h-8 bg-gray-300" />}
            </div>
            <div>
              <h4 className="font-semibold">A title that engages the visitors</h4>
              <p className="text-sm text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Customer Reviews */}
      <Reviews />

      <Footer />
    </div>
  );
}