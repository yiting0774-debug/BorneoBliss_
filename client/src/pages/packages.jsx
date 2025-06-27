import React, { useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import ScrollToTopButton from "../components/scroll2TopButton";
import { useTranslation } from "react-i18next";
import data from "../data";
import ticket from "../assets/ticket.png";

export default function PackagesPage() {
  const { t } = useTranslation();
  const [showAll, setShowAll] = useState(false);

  const tours = data.en.package || [];
  console.log("Tours:", tours);
  const displayedTours = showAll ? tours : tours.slice(0, 6);

  return (
    <div className="bg-white text-gray-900">
      <Header />

      <div className="px-6 md:px-12 py-12 max-w-screen-xl mx-auto">
        <h1 className="text-4xl font-light mb-2">Do not miss</h1>
        <h2 className="text-5xl font-bold mb-6">{t("packages")}</h2>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Explore our latest curated travel experiences, from relaxing getaways
          to adventurous excursions across Borneo and beyond.
        </p>

        <div className="flex gap-10 mb-16">
          {/* Filters (disabled UI) */}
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
              <p className="font-semibold">{t("categories")}</p>
              <label className="block">
                <input type="checkbox" className="mr-2" disabled />
                Nature
              </label>
            </div>
          </div>

          {/* Packages Display Section */}
          <div className="flex-1 space-y-20">
            <section>
              <h3 className="text-2xl font-bold mb-6">
                {t("popular")} {t("packages")}
              </h3>

              {displayedTours.length === 0 ? (
                <p>No packages available.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedTours.map((pkg, i) => (
                    <div
                      key={i}
                      className="border rounded overflow-hidden shadow-sm block hover:shadow-md transition bg-white"
                    >
                      <img
                        src={new URL(`../assets/uploads/${pkg.image}`, import.meta.url).href}
                        alt={pkg.name}
                        className="w-full h-48 object-cover rounded mb-3"
                      />
                      <div className="p-4">
                        <p className="text-sm text-gray-700 mb-1">
                          {pkg.price || "No price"}
                        </p>
                        <p className="font-semibold text-sm mb-2">
                          {pkg.name}
                        </p>
                        <p className="text-xs text-gray-500 italic">
                          {pkg.duration || "No duration"}
                        </p>
                      </div>
                    </div>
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

      {/* Business Promo Section */}
      <div
        className="mt-20 text-center py-80 px-4 rounded relative"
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

        <button className="bg-black text-white px-6 py-3 rounded font-semibold text-sm md:text-base hover:bg-gray-800">
          {t("learn_more").toUpperCase()}
        </button>
      </div>

      <ScrollToTopButton />

      <Footer />
    </div>
  );
}