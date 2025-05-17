import React from "react";
import Header from "../components/header";
import SubscribeNewsletter from "../components/subscribtion";
import Footer from "../components/footer";
// import { useTranslation } from "react-i18next";

export default function TravelIdeasPage() {
    // const { t } = useTranslation();
    return (
        <div className="font-sans antialiased text-gray-900">
            <Header />

            <main className="max-w-7xl mx-auto py-10 px-6">
                <h2 className="text-4xl font-bold mb-0">Travel Deals</h2>
                <p className="text-2xl font-light mb-2">For you to wander</p>
                <p className="text-gray-600 mb-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>

                {/* Sidebar + Cards Layout */}
                <div className="flex gap-10 mb-8">
                    {/* Filter Sidebar */}
                    <div className="w-full max-w-xs">
                    <label className="block font-semibold mb-2">State</label>
                    <select className="w-full border rounded px-3 py-2">
                        <option>SELECT STATE</option>
                    </select>

                    <label className="block font-semibold mt-6 mb-2">Duration</label>
                    <div className="space-y-2">
                        <label className="flex items-center"><input type="checkbox" defaultChecked className="mr-2" /> Label</label>
                        <label className="flex items-center"><input type="checkbox" defaultChecked className="mr-2" /> Label</label>
                        <label className="flex items-center"><input type="checkbox" defaultChecked className="mr-2" /> Label</label>
                    </div>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
                    {[...Array(6)].map((_, index) => (
                        <div key={index} className="border rounded p-4">
                        <div className="h-32 bg-gray-200 mb-2 flex items-center justify-center text-center text-sm">
                            {index % 3 === 0 ? "Explore lush jungles" : index % 3 === 1 ? "Crystal clear waters" : "Cultural immersion"}
                        </div>
                        <p className="text-sm text-gray-700 mb-1 font-medium">
                            {index === 0 ? "3 Days 2 Nights" :
                            index === 1 ? "3 Days 2 Nights" :
                            index === 2 ? "4 Days 3 Nights" :
                            index === 3 ? "4 Days 3 Nights" :
                            index === 4 ? "5 Days 4 Nights" : "3 Days 2 Nights"}
                        </p>
                        <h3 className="text-sm font-semibold">
                            {index % 3 === 0 ? "Sarawak, Malaysia" : index % 3 === 1 ? "Sabah, Malaysia" : "Brunei"}
                        </h3>
                        </div>
                    ))}
                    </div>
                </div>

                {/* Pagination */}
                <div className="flex justify-center space-x-2 text-sm text-gray-500">
                    <button className="text-gray-300" disabled>← Previous</button>
                    <span className="px-2 py-1 bg-black text-white rounded">1</span>
                    <button>2</button>
                    <button>3</button>
                    <span>...</span>
                    <button>67</button>
                    <button>68</button>
                    <button>Next →</button>
                </div>
            </main>

            <SubscribeNewsletter />

            <Footer />
        </div>
    );
}