import React from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import SubscribeNewsletter from "../components/subscribtion";

export default function DealsPackagesPage() {
  return (
    <div className="bg-[#FFFFF7]">
        <Header />

        <div className="px-6 md:px-12 py-12 max-w-screen-xl mx-auto">
            <h1 className="text-4xl font-light mb-2">Do not miss</h1>
            <h2 className="text-5xl font-bold mb-6">Deals & Packages</h2>
            <p className="text-gray-600 mb-8 max-w-2xl">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            {/* Search & Filter Section */}
            <div className="grid md:grid-cols-4 gap-8">
                <div className="col-span-1 space-y-6">
                    <input type="text" placeholder="Search" className="w-full border border-gray-300 p-2 rounded" />

                    <select className="w-full border border-gray-300 p-2 rounded">
                    <option>SELECT STATE</option>
                    <option>Sarawak</option>
                    <option>Sabah</option>
                    <option>Brunei</option>
                    </select>

                    <input type="text" placeholder="Campaigns" className="w-full border border-gray-300 p-2 rounded" />

                    <div className="space-y-2">
                    <p className="font-semibold">Categories</p>
                    <label className="block">
                        <input type="checkbox" className="mr-2" /> Local
                    </label>
                    <label className="block">
                        <input type="checkbox" className="mr-2" /> Bundle
                    </label>
                    <label className="block">
                        <input type="checkbox" className="mr-2" /> Ticket
                    </label>
                    </div>
                </div>

                {/* New Deals & Packages */}
                <div className="md:col-span-3">
                    <h3 className="text-4xl font-bold mb-6">New Deals & Packages</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="bg-gray-100 p-6 rounded shadow text-center">
                        <p className="font-medium mb-2">Explore local sights</p>
                        <p className="text-sm text-gray-500 mb-1">Couple room + meals</p>
                        <p className="text-sm text-gray-700">3 Days / 2 Nights</p>
                        <p className="text-sm text-gray-700">Sarawak, Malaysia</p>
                        </div>
                    ))}
                    </div>

                    <div className="mt-6 text-center">
                        <button className="bg-black text-white px-6 py-2 rounded">View all deals & packages</button>
                    </div>
                </div>
            </div>

            {/* Popular Deals & Packages */}
            <div className="mt-16">
                <h3 className="text-4xl font-bold mb-6">Popular Deals & Packages</h3>
                <div className="grid md:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-gray-100 p-6 rounded shadow text-center">
                        <p className="font-medium mb-2">Explore local sights</p>
                        <p className="text-sm text-gray-500 mb-1">Couple room + meals</p>
                        <p className="text-sm text-gray-700">3 Days / 2 Nights</p>
                        <p className="text-sm text-gray-700">Sarawak, Malaysia</p>
                    </div>
                    ))}
                </div>
                <div className="mt-6 text-center">
                    <button className="bg-black text-white px-6 py-2 rounded">View all deals & packages</button>
                </div>
            </div>
        </div>

        {/* Business Account Promo Section */}
        <div className="mt-20 text-center bg-gray-50 py-12 rounded">
            <h4 className="text-xl text-gray-600 font-medium mb-2">Upgrade to a Borneo Bliss Business Account</h4>
            <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Exclusive Perks for Businesses & Travel Vendors!</h2>
            <p className="text-gray-700 max-w-2xl mx-auto mb-6">
                Join our Business Account and unlock powerful tools to buy bundles easily, access exclusive discounts, and maximize your reach on the Borneo Bliss platform. Learn more about how a Borneo Bliss Business Account can help you grow your business.
            </p>
            <button className="bg-black text-white px-6 py-3 rounded font-semibold">LEARN MORE</button>
        </div>

        <SubscribeNewsletter />

        <Footer />
    </div>
  );
}