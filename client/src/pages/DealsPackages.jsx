import React from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import SubscribeNewsletter from "../components/subscribtion";
import { useTranslation } from "react-i18next";

export default function DealsPackagesPage() {
    const { t } = useTranslation();
  return (
    <div className="bg-white text-gray-900">
      <Header />

      <div className="px-6 md:px-12 py-12 max-w-screen-xl mx-auto">
        <h1 className="text-4xl font-light mb-2">Do not miss</h1>
        <h2 className="text-5xl font-bold mb-6">{t("deals")} &amp; {t("packages")}</h2>
        <p className="text-gray-600 mb-8 max-w-2xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        {/* Shared Filter + New Deals */}
        <div className="flex gap-10 mb-16">
          {/* Filters */}
          <div className="w-full max-w-xs space-y-6">
            <input type="text" placeholder="SEARCH" className="w-full border p-2 rounded" />
            <select className="w-full border p-2 rounded">
              <option>SELECT STATE</option>
              <option>Sarawak</option>
              <option>Sabah</option>
              <option>Brunei</option>
            </select>
            <input type="text" placeholder="Campaigns" className="w-full border p-2 rounded" />
            <div className="space-y-2">
              <p className="font-semibold">Categories</p>
              {["Label", "Label", "Label"].map((label, i) => (
                <label key={i} className="block">
                  <input type="checkbox" className="mr-2" /> {label}
                </label>
              ))}
            </div>
          </div>

          {/* New + Popular Side by Side */}
          <div className="flex-1 space-y-20">
            {/* New Deals */}
            <section>
              <h3 className="text-2xl font-bold mb-6">{t("new")} {t("deals")} &amp; {t("packages")}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="border rounded p-4">
                    <div className="h-32 bg-gray-100 mb-2 flex items-center justify-center text-center text-sm">
                      {i % 3 === 0
                        ? "Explore lush jungles"
                        : i % 3 === 1
                        ? "Crystal clear waters"
                        : "Cultural immersion"}
                    </div>
                    <p className="text-sm text-gray-700 mb-1">
                        {
                            i === 0 ? "3 Days 2 Nights" : 
                            i === 1 ? "3 Days 2 Nights" : 
                            i === 2 ? "4 Days 3 Nights" : 
                            i === 3 ? "4 Days 3 Nights" : 
                            i === 4 ? "5 Days 4 Nights" : 
                            "3 Days 2 Nights"
                        }
                    </p>
                    <p className="font-semibold text-sm">
                      {i % 3 === 0 ? "Sarawak, Malaysia" : i % 3 === 1 ? "Sabah, Malaysia" : "Brunei"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <button className="bg-black text-white px-6 py-2 rounded inline-flex items-center gap-2">
                  {t("view_all")} {t("deals")} &amp; {t("packages")} 
                  <span>➜</span>
                </button>
              </div>
            </section>

            {/* Popular Deals */}
            <section>
              <h3 className="text-2xl font-bold mb-6">{t("popular")} {t("deals")} &amp; {t("packages")}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="border rounded p-4">
                    <div className="h-32 bg-gray-100 mb-2 flex items-center justify-center text-center text-sm">
                      {i % 3 === 0
                        ? "Explore lush jungles"
                        : i % 3 === 1
                        ? "Crystal clear waters"
                        : "Cultural immersion"}
                    </div>
                    <p className="text-sm text-gray-700 mb-1">
                      {i === 0 ? "3 Days 2 Nights" : i === 1 ? "3 Days 2 Nights" : i === 2 ? "4 Days 3 Nights" : i === 3 ? "4 Days 3 Nights" : i === 4 ? "5 Days 4 Nights" : "3 Days 2 Nights"}
                    </p>
                    <p className="font-semibold text-sm">
                      {i % 3 === 0 ? "Sarawak, Malaysia" : i % 3 === 1 ? "Sabah, Malaysia" : "Brunei"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <button className="bg-black text-white px-6 py-2 rounded inline-flex items-center gap-2">
                  {t("view_all")} {t("deals")} &amp; {t("packages")}
                  <span>➜</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Business Account Promo */}
      <div className="mt-20 text-center bg-gray-50 py-12">
        <h4 className="text-xl text-gray-600 font-medium mb-2">
          Upgrade to a Borneo Bliss Business Account
        </h4>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
          Exclusive Perks for Businesses & Travel Vendors!
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto mb-6">
          Join our Business Account and unlock powerful tools to buy bundles easily, access exclusive discounts, and maximize your reach on the Borneo Bliss platform.
        </p>
        <button className="bg-black text-white px-6 py-3 rounded font-semibold">
          {t("learn_more").toUpperCase()}
        </button>
      </div>

      <SubscribeNewsletter />
      
      <Footer />
    </div>
  );
}