import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import ScrollToTopButton from "../components/scroll2TopButton";
import { useTranslation } from "react-i18next";
import axios from "axios";
import data from "../data";
import emptyImage from "../assets/empty.webp";
import ticket from "../assets/ticket.png";

export default function DealsPage() {
  const { t } = useTranslation();
  const [prices, setPrices] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showAll, setShowAll] = useState(false);

  const langData = data.en;
  const categories = ["adventures", "culture", "nature"];

  // Load local data and tag with category and id
  const allTours = categories.flatMap((cat) =>
    langData[cat].map((tour, i) => ({
      ...tour,
      category: cat,
      id: `${cat}-${i}`,
    }))
  );

  // Merge backend price + image_path
  const mergedTours = allTours.map((tour) => {
    const matched = prices.find((p) => p.name === tour.name);
    return {
      ...tour,
      price: matched?.price || null,
      image_path: matched?.image_path || tour.image,
      tour_id: matched?.tour_id || tour.id,
      type: "deal",
    };
  });

  // Filter by search and selected categories
  const filteredTours = mergedTours.filter((tour) => {
    const matchesSearch = tour.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategories.length === 0 || selectedCategories.includes(tour.category);
    return matchesSearch && matchesCategory;
  });

  const displayedTours = showAll ? filteredTours : filteredTours.slice(0, 6);

  useEffect(() => {
    axios
      .get("http://localhost:5174/view_tours")
      .then((res) => setPrices(res.data))
      .catch((err) => console.error("Error fetching prices:", err));
  }, []);

  const handleCategoryChange = (type) => {
    setSelectedCategories((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategories([]);
  };

  const getImageUrl = (path) => {
    if (!path) return emptyImage;
    return path.startsWith("/uploads/")
      ? `http://localhost:5174/assets${path}`
      : `http://localhost:5174/assets/uploads/${path}`;
  };

  return (
    <div className="bg-[var(--color-quaternary)] text-gray-900">
      <Header />

      <div className="max-w-screen-xl mx-auto px-4 md:px-8 py-12">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-4">{t("travel")} {t("deals")}</h1>
          <h2 className="text-4xl font-light mb-2"></h2>
          <p className="text-gray-600 max-w-2xl">
            Explore our latest curated travel experiences, from relaxing getaways to adventurous
            excursions across Borneo and beyond.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-10 mb-16">
          {/* Filters */}
          <aside className="w-full md:max-w-xs space-y-6">
            <input
              id="searchInput"
              type="text"
              placeholder="Search..."
              className="w-full border p-2 rounded bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div>
              <p className="font-semibold mb-2">{t("categories")}</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleCategoryChange(type)}
                    className={`px-3 py-1 rounded-full border capitalize ${
                      selectedCategories.includes(type)
                        ? "bg-[var(--color-secondary)] text-[var(--color-tertiary)]"
                        : "bg-white text-black"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {(searchTerm.trim() !== "" || selectedCategories.length > 0) && (
              <button
                onClick={clearFilters}
                className="text-sm bg-[var(--color-primary)] hover:bg-[var(--color-accent)] rounded px-3 py-1 text-[var(--color-tertiary)] w-full"
              >
                {t("clear")} {t("filter")}
              </button>
            )}
          </aside>

          {/* Tour Cards */}
          <section className="flex-1">
            <h3 className="text-2xl font-bold mb-6">
              {t("new")} {t("deals")}
            </h3>

            {displayedTours.length === 0 ? (
              <p className="text-gray-500">{t("mssg.no_deal")}</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedTours.map((tour) => (
                  <Link
                    to={`/deals/${tour.tour_id}`}
                    key={tour.tour_id}
                    className="border rounded overflow-hidden shadow-sm hover:shadow-lg transition"
                  >
                    <img
                      src={getImageUrl(tour.image_path)}
                      alt={tour.name}
                      className="h-48 w-full object-cover"
                    />
                    <div className="p-4">
                      <p className="text-sm text-gray-700 mb-1">
                        {tour.price !== null
                          ? `${parseFloat(tour.price).toFixed(2)} MYR`
                          : "No price"}
                      </p>
                      <p className="font-semibold text-base">{tour.name}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {filteredTours.length > 6 && (
              <div className="mt-6 text-center">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="bg-[var(--color-primary)] text-white px-6 py-2 rounded hover:bg-gray-800"
                >
                  {showAll ? t("view_less") : t("view_all")} {t("deals")}
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Promo Section */}
        <div
          className="mt-20 text-center py-42 px-4 rounded relative"
          style={{
            backgroundImage: `url(${ticket})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h4 className="text-lg md:text-xl text-gray-800 font-medium mb-2">
            {t("registration.upgrade")}
          </h4>

          <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            {t("registration.perks")}
          </h2>

          <p className="text-base md:text-lg text-gray-800 max-w-2xl mx-auto mb-8">
            Join our Business Account and unlock powerful tools to buy bundles easily,
            access exclusive discounts, and maximize your reach on the Borneo Bliss platform.
          </p>

          <Link to="/business/registration">
            <button className="bg-[var(--color-primary)] text-white px-6 py-3 rounded font-semibold text-sm md:text-base hover:bg-gray-800">
              {t("learn_more").toUpperCase()}
            </button>
          </Link>
        </div>
      </div>

      <ScrollToTopButton />

      <Footer />
    </div>
  );
}