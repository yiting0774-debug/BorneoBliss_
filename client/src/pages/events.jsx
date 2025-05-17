import React, { useState } from "react";
import SubscribeNewsletter from "../components/subscribtion";
import Header from "../components/header";
import Footer from "../components/footer";

export default function EventsPage() {
  const [selectedMonth, setSelectedMonth] = useState("JAN");
  const [selectedYear, setSelectedYear] = useState(2025);
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

  return (
    <>
        <Header />

        <div className="p-8 max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-2">Events & Happenings</h1>
            <p className="mb-6 text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            {/* Search & Categories */}
            <div className="flex gap-8 mb-6">
                <div>
                <label className="block font-semibold mb-1">Search</label>
                <input type="text" placeholder="SEARCH" className="border px-2 py-1 w-40" />

                <div className="mt-4">
                    <p className="font-semibold mb-1">Categories</p>
                    <div className="flex flex-col gap-1">
                    <label><input type="checkbox" className="mr-2" /> Label</label>
                    <label><input type="checkbox" className="mr-2" /> Label</label>
                    <label><input type="checkbox" className="mr-2" /> Label</label>
                    </div>
                </div>
                </div>

                <div className="flex-1">
                {/* Year and Month Navigation */}
                <div className="flex items-center justify-between mb-4">
                    <button onClick={() => setSelectedYear(selectedYear - 1)}>&larr;</button>
                    <span className="font-bold text-lg">YEAR {selectedYear}</span>
                    <button onClick={() => setSelectedYear(selectedYear + 1)}>&rarr;</button>
                </div>

                <div className="flex gap-4 mb-6">
                    {months.map((month) => (
                    <button
                        key={month}
                        onClick={() => setSelectedMonth(month)}
                        className={`uppercase text-sm font-semibold ${selectedMonth === month ? "text-pink-500 border-b-2 border-pink-500" : "text-gray-600"}`}
                    >
                        {month}
                    </button>
                    ))}
                </div>

                {/* January Highlights */}
                <h2 className="text-2xl font-semibold mb-2">January Highlights</h2>
                <p className="mb-2 text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <div className="bg-gray-200 h-40 flex items-center justify-center mb-8">
                    Explore lush jungles
                </div>

                {/* Other Happenings */}
                <h2 className="text-2xl font-semibold mb-2">Other Happenings</h2>
                <p className="mb-2 text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-gray-200 h-32 flex flex-col justify-between p-2">
                    <span className="text-sm">Explore lush jungles</span>
                    <span className="text-xs font-bold">02 Jan 2025</span>
                    </div>
                    <div className="bg-gray-200 h-32 flex flex-col justify-between p-2">
                    <span className="text-sm">Crystal clear waters</span>
                    <span className="text-xs font-bold">10 Jan 2025</span>
                    </div>
                    <div className="bg-gray-200 h-32 flex flex-col justify-between p-2">
                    <span className="text-sm">Cultural immersion</span>
                    <span className="text-xs font-bold">22 Jan 2025 - 29 Jan 2025</span>
                    </div>
                </div>
                </div>
            </div>
        </div>

        {/* Newsletter Section */}
        <SubscribeNewsletter />

        <Footer />
    </>
  );
}