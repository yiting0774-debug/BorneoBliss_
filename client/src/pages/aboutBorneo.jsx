import React from "react";
import Header from "../components/header";
import SubscribeNewsletter from "../components/subscribtion";
import Footer from "../components/footer";

export default function AboutBorneoPage() {
  return (
    <div>
        <Header />

        <div className="bg-[#fdfcf7] min-h-screen font-sans text-[#000] px-6 md:px-20 py-10">
        {/* Top section */}
        <div className="bg-[#e6e6e6] p-6 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div className="mb-4 md:mb-0">
            <h1 className="text-4xl font-bold">About Borneo</h1>
            </div>
            <div className="flex flex-col gap-4">
            <button className="bg-white border border-blue-300 hover:bg-blue-100 px-6 py-3 rounded-lg flex items-center gap-2 shadow">
                About Borneo
            </button>
            <button className="bg-white border border-blue-300 hover:bg-blue-100 px-6 py-3 rounded-lg flex items-center gap-2 shadow">
                Stepping into Borneo
            </button>
            <button className="bg-white border border-blue-300 hover:bg-blue-100 px-6 py-3 rounded-lg flex items-center gap-2 shadow">
                Touring Borneo with Ease
            </button>
            <button className="bg-white border border-blue-300 hover:bg-blue-100 px-6 py-3 rounded-lg flex items-center gap-2 shadow">
                Travel Guide
            </button>
            </div>
        </div>

        {/* Content sections */}
        <div className="space-y-16 text-sm md:text-base leading-relaxed">
            {/* Geography */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="md:w-2/3">
                <h2 className="font-bold text-lg">Geography</h2>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam...
                </p>
            </div>
            <div className="w-[160px] h-[120px] bg-[#d9d9d9] rounded-lg"></div>
            </div>

            {/* Region and Weather */}
            <div>
            <h2 className="font-bold text-lg">Region and Weather</h2>
            <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </p>
            </div>

            {/* Origins and Industry */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="w-[160px] h-[180px] bg-[#d9d9d9] rounded-lg"></div>
            <div className="md:w-2/3">
                <h2 className="font-bold text-lg">Origins and Industry</h2>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
                </p>

                <h2 className="font-bold text-lg mt-4">Citizens and Lifestyle</h2>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris...
                </p>
            </div>
            </div>

            {/* Religion and Language */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="md:w-2/3">
                <h2 className="font-bold text-lg">Established religion</h2>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
                </p>

                <h2 className="font-bold text-lg mt-4">Mother tongue</h2>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris...
                </p>
            </div>
            <div className="w-[160px] h-[140px] bg-[#d9d9d9] rounded-lg"></div>
            </div>
        </div>
        </div>

        <SubscribeNewsletter />

        <Footer />
    </div>
  );
}