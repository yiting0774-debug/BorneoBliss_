import React from "react";
import Header from "../components/header";
import SubscribeNewsletter from "../components/subscribtion";
import Footer from "../components/footer";

export default function ExperiencePage() {
  return (
    <div className="font-sans antialiased text-gray-900">
      <Header />

      <main className="max-w-7xl mx-auto py-10 px-6">
        <h2 className="text-4xl font-bold mb-2">Experience Borneo</h2>
        <p className="text-gray-600 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        {/* Fixed layout: row with sidebar + cards */}
        <div className="flex gap-10 mb-8">
          {/* Sidebar filter */}
          <div className="w-full max-w-xs">
            <label className="block font-semibold mb-2">State</label>
            <select className="w-full border rounded px-3 py-2">
              <option>SELECT STATE</option>
            </select>

            <label className="block font-semibold mt-6 mb-2">Topic</label>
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
                <h3 className="font-medium">
                  {index % 3 === 0 ? "Rainforest Retreat" : index % 3 === 1 ? "Tropical Paradise" : "Heritage Trail"}
                </h3>
                <p className="text-sm text-gray-700 font-semibold">
                  {index % 3 === 0 ? "Sarawak, Malaysia" : index % 3 === 1 ? "Sabah, Malaysia" : "Brunei"}
                </p>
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