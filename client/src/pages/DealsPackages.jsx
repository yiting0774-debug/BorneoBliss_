import React, { useEffect, useState } from "react";name
import { Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";
import { useTranslation } from "react-i18next";

export default function DealsPackagesPage() {
  const { t } = useTranslation();
  const [tours, setTours] = useState([]);
  const [placeTypes, setPlaceTypes] = useState([]);
  const [showAll, setShowAll] = useState(false);

  // Fetch tours data
  useEffect(() => {
    fetch("http://localhost:5174/view_tours")
      .then((res) => res.json())
      .then((data) => setTours(data))
      .catch((err) => console.error("Failed to load tours:", err));
  }, []);

  // Fetch categories (ENUM)
  useEffect(() => {
    fetch("http://localhost:5174/place-types")
      .then((res) => res.json())
      .then((data) => setPlaceTypes(data))
      .catch((err) => console.error("Failed to load place types:", err));
  }, []);

  const displayedTours = showAll ? tours : tours.slice(0, 6);

  return (
    <div className="bg-white text-gray-900">
      <Header />

      <div className="px-6 md:px-12 py-12 max-w-screen-xl mx-auto">
        <h1 className="text-4xl font-light mb-2">Do not miss</h1>
        <h2 className="text-5xl font-bold mb-6">
          {t("deals")} &amp; {t("packages")}
        </h2>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Explore our latest curated travel experiences, from relaxing getaways
          to adventurous excursions across Borneo and beyond.
        </p>

        <div className="flex gap-10 mb-16">
          {/* Filters */}
          <div className="w-full max-w-xs space-y-6">
            <input
              type="text"
              placeholder="SEARCH"
              className="w-full border p-2 rounded"
              disabled
            />
            <select className="w-full border p-2 rounded" disabled>
              <option>SELECT STATE</option>
              <option>Sarawak</option>
              <option>Sabah</option>
              <option>Brunei</option>
            </select>

            <div className="space-y-2">
              <p className="font-semibold">Categories</p>
              {placeTypes.map((type) => (
                <label key={type} className="block capitalize">
                  <input type="checkbox" className="mr-2" value={type} disabled />
                  {t(type)}
                </label>
              ))}
            </div>
          </div>

          {/* New Deals Section */}
          <div className="flex-1 space-y-20">
            <section>
              <h3 className="text-2xl font-bold mb-6">
                {t("new")} {t("deals")}
              </h3>

              {displayedTours.length === 0 ? (
                <p>No tours available.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedTours.map((tour, i) => (
                    <Link
                      to={`/tour/${tour.tour_id}`}
                      key={tour.tour_id || i}
                      className="border rounded overflow-hidden shadow-sm block hover:shadow-md transition"
                    >
                      {tour.image_path ? (
                        <img
                          src={`http://localhost:5174${tour.image_path}`}
                          alt={tour.name}
                          className="h-40 w-full object-cover"
                        />
                      ) : (
                        <div className="h-40 bg-gray-200 flex items-center justify-center text-sm">
                          No image
                        </div>
                      )}
                      <div className="p-4">
                        <p className="text-sm text-gray-700 mb-1">
                          {tour.price
                            ? `${parseFloat(tour.price).toFixed(2)} MYR`
                            : "No price"}
                        </p>
                        <p className="font-semibold text-sm">{tour.name}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              {tours.length > 6 && (
                <div className="mt-6 text-center">
                  <button
                    onClick={() => setShowAll(!showAll)}
                    className="bg-black text-white px-6 py-2 rounded inline-flex items-center gap-2"
                  >
                    {showAll ? t("view_less") : t("view_all")} {t("deals")}
                    <span>➜</span>
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>

      {/* Business Promo */}
      <div className="mt-20 text-center bg-gray-50 py-12">
        <h4 className="text-xl text-gray-600 font-medium mb-2">
          Upgrade to a Borneo Bliss Business Account
        </h4>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
          Exclusive Perks for Businesses & Travel Vendors!
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-6">
          Join our Business Account and unlock powerful tools to buy bundles
          easily, access exclusive discounts, and maximize your reach on the
          Borneo Bliss platform.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded font-semibold">
          {t("learn_more").toUpperCase()}
        </button>
      </div>

      <Footer />
    </div>
  );
}