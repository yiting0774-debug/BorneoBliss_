import React, { useState, useEffect } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import paper from "../assets/paper.png";
import { FaCaretLeft, FaCaretRight } from "react-icons/fa";
import data from "../data";
import { useTranslation } from "react-i18next";

const categoryColors = {
  "Festival": "bg-purple-200 text-purple-800",
  "Arts & Culture": "bg-pink-200 text-pink-800",
  "Foods & Drinks": "bg-yellow-200 text-yellow-800",
  "Music": "bg-green-200 text-green-800",
  "Sports": "bg-blue-200 text-blue-800",
  "Nature": "bg-teal-200 text-teal-800",
  "Entertainment": "bg-red-200 text-red-800",
};

const allCategories = Object.keys(categoryColors);

const monthsFull = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export default function EventsPage() {
  const { t } = useTranslation();
  const [selectedMonth, setSelectedMonth] = useState("January");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const selectedYear = 2025;

  const monthEvents = data.en.event.find((m) => m.month === selectedMonth)?.events || [];

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchInput]);

  const filteredEvents = monthEvents.filter((event) => {
    const lowerSearch = debouncedSearch.toLowerCase();
    const matchesSearch =
      event.name.toLowerCase().includes(lowerSearch) ||
      event.description.toLowerCase().includes(lowerSearch) ||
      event.categories.some((c) => c.toLowerCase().includes(lowerSearch));

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.some((cat) => event.categories.includes(cat));

    return matchesSearch && matchesCategory;
  });

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSearchInput("");
    setSelectedCategories([]);
  };

  return (
    <div className="border-b border-[var(--color-accent)]">
      <Header />

      <div className="p-6 sm:p-8 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">{t("events")}</h1>
        <p className="mb-6 text-gray-700">
          Experience the celebrations happening all year round.
        </p>

        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          {/* Sidebar */}
          <div className="w-full lg:w-64">
            <label className="block font-semibold mb-1">{t("search")}</label>
            <input
              type="text"
              placeholder="Search..."
              className="border px-3 py-2 w-full rounded"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <div className="mt-4">
              <p className="font-semibold mb-1">{t("categories")}</p>
              <div className="flex flex-col gap-2">
                {allCategories.map((cat) => (
                  <label key={cat} className="inline-flex items-center gap-2 text-sm text-gray-800">
                    <input
                      type="checkbox"
                      className="form-checkbox rounded-full w-4 h-4 text-pink-500"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                    />
                    {cat}
                  </label>
                ))}
              </div>
            </div>
            {(searchInput.trim() !== "" || selectedCategories.length > 0) && (
              <button
                onClick={clearFilters}
                className="mt-4 text-sm bg-gray-100 hover:bg-gray-200 rounded px-3 py-1 text-gray-700 w-full"
              >
                {t("clear")} {t("filter")}
              </button>
            )}
          </div>

          {/* Events Section */}
            <div
                className="flex-1 relative w-full min-h-full rounded-xl overflow-hidden"
                style={{
                    backgroundImage: `url(${paper})`,
                    backgroundSize: "114% 125%",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                    backgroundBlendMode: "multiply",
                }}
            >
                <div className="bg-white/60 rounded-xl p-6">
                    {/* Month Navigation */}
                    <div className="flex flex-col items-center text-center mb-6">
                    <span className="font-bold text-lg mb-2">YEAR {selectedYear}</span>
                    <div className="flex items-center justify-between w-full">
                        <button
                        onClick={() => {
                            const currentIndex = monthsFull.indexOf(selectedMonth);
                            if (currentIndex > 0) setSelectedMonth(monthsFull[currentIndex - 1]);
                        }}
                        disabled={selectedMonth === monthsFull[0]}
                        className="px-2 disabled:text-gray-300"
                        >
                        <FaCaretLeft size={20} />
                        </button>

                        <div className="flex-1 flex justify-center gap-3 overflow-x-auto scrollbar-hide">
                        {monthsFull.map((month) => (
                            <button
                            key={month}
                            onClick={() => setSelectedMonth(month)}
                            className={`uppercase text-sm font-semibold whitespace-nowrap ${
                                selectedMonth === month
                                ? "text-pink-500 border-b-2 border-pink-500"
                                : "text-gray-600"
                            }`}
                            >
                            {month.slice(0, 3)}
                            </button>
                        ))}
                        </div>

                        <button
                        onClick={() => {
                            const currentIndex = monthsFull.indexOf(selectedMonth);
                            if (currentIndex < monthsFull.length - 1)
                            setSelectedMonth(monthsFull[currentIndex + 1]);
                        }}
                        disabled={selectedMonth === monthsFull[monthsFull.length - 1]}
                        className="px-2 disabled:text-gray-300"
                        >
                        <FaCaretRight size={20} />
                        </button>
                    </div>
                    </div>

                    {/* Events List */}
                    <h2 className="text-2xl font-semibold mb-4">{selectedMonth} Highlights</h2>
                    <p className="mb-4 text-gray-700">
                    Be part of Borneo’s diverse festivities, occasions and celebrations.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredEvents.length === 0 ? (
                        <div className="text-center text-gray-500 col-span-full py-10">
                        <p className="text-lg font-semibold">Stay tuned for future happenings.</p>
                        <p className="text-sm">We’re continuously updating events — check back soon!</p>
                        </div>
                    ) : (
                        filteredEvents.map((event, idx) => (
                        <div
                            key={idx}
                            className="flex flex-col justify-between bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition-shadow duration-300 p-5 h-full"
                        >
                            <div className="space-y-3">
                                <h3 className="text-lg font-bold text-gray-900">{event.name}</h3>
                                <p className="text-sm text-gray-600 line-clamp-3">{event.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {event.categories?.map((cat, index) => (
                                    <span
                                        key={index}
                                        className={`${
                                        categoryColors[cat] || "bg-gray-100 text-gray-700"
                                        } text-xs font-semibold px-2.5 py-1 rounded-full`}
                                    >
                                        {cat}
                                    </span>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-4 pt-3 border-t text-center text-sm font-medium text-gray-700">
                                {event.date}
                            </div>
                        </div>
                        ))
                    )}
                    </div>
                </div>
            </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}