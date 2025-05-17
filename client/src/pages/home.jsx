import React, { useEffect } from "react";
import axios from "axios";
import Header from "../components/header";
import Footer from "../components/footer";
import SubscribeNewsletter from "../components/subscribtion";
import { FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { useTranslation } from "react-i18next";

export default function Home() {
    const { t } = useTranslation();
    useEffect(() => {
        axios.get('http://localhost:5174/')
            .then((res) => {
            console.log(res.data.message);
            })
            .catch((err) => {
            console.error("Server error:", err);
            });
    }, []);

  const Card = ({ title, subtitle }) => (
    <div className="rounded overflow-hidden shadow border text-center p-4 bg-white">
        <div className="bg-gray-200 h-40 flex items-center justify-center text-sm font-medium mb-4">
            {title}
        </div>
        <p className="text-sm text-gray-600">{subtitle}</p>
    </div>
  );  

  return (
    <div className="bg-[#FFFFF7]">
        <Header variant="default" />

        {/* Main Section */}
        <div className="relative w-full">
            <img
            src="src/assets/td1.jpg"
            className="w-full h-[90vh] object-cover"
            alt="Borneo landscape"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4 text-center">
                <h1 className="text-7xl font-bold mb-4 drop-shadow-lg">
                    Discover the Beauty of Borneo
                </h1>
                <p className="text-xl mb-6 max-w-xl drop-shadow">
                    Explore the wonders of Borneo through our curated travel experiences.
                </p>
                <button 
                    className="bg-[#F47700] hover:bg-transparent hover:border-2 border-amber-600 hover:text-[#f47700] text-white font-semibold py-2 px-6 rounded inline-flex items-center shadow-md"
                >
                    {t("discover_more")}
                    <FaChevronRight className="ml-2" />
                </button>
            </div>
        </div>

        {/* Slider */}
        <div className="relative w-6xl h-full justify-center items-center m-auto">
            <Swiper 
                centeredSlides={true}
                navigation
                modules={[Autoplay, Pagination, Navigation]}
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                className="w-full h-full mt-8"
            >
                <SwiperSlide>hELLO</SwiperSlide>
                <SwiperSlide>hELLO2</SwiperSlide>
                <SwiperSlide>hELLO3</SwiperSlide>
                <SwiperSlide>hELLO4</SwiperSlide>
            </Swiper>
        </div>

        {/* Divider */}
        <div className="w-full h-[200px]">
            <hr className="border-t border-black opacity-10 w-full" />
        </div>

        {/* Destination Section */}
        <div className="relative w-full h-full px-4 md:px-24 pb-16">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-2">Featured Destinations</h2>
                <p className="text-sm text-gray-600">
                Explore the wonders of Borneo through our curated travel experiences.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="rounded overflow-hidden shadow border text-center">
                <div className="bg-gray-200 h-48 flex items-center justify-center text-xs">
                    Explore lush jungles
                </div>
                <div className="p-4">
                    <h3 className="font-medium">Rainforest Retreat</h3>
                    <p className="font-bold">Sarawak, Malaysia</p>
                </div>
                </div>

                {/* Card 2 */}
                <div className="rounded overflow-hidden shadow border text-center">
                <div className="bg-gray-200 h-48 flex items-center justify-center text-xs">
                    Crystal clear waters
                </div>
                <div className="p-4">
                    <h3 className="font-medium">Tropical Paradise</h3>
                    <p className="font-bold">Sabah, Malaysia</p>
                </div>
                </div>

                {/* Card 3 */}
                <div className="rounded overflow-hidden shadow border text-center">
                <div className="bg-gray-200 h-48 flex items-center justify-center text-xs">
                    Cultural immersion
                </div>
                <div className="p-4">
                    <h3 className="font-medium">Heritage Trail</h3>
                    <p className="font-bold">Brunei</p>
                </div>
                </div>
            </div>

            {/* View All Button */}
            <div className="flex justify-center mt-10">
                <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition">
                {t("view_destinations")}
                </button>
            </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[200px]">
            <hr className="border-t border-black opacity-10 w-full" />
        </div>

        {/* Things To Do Section */}
        <div className="relative w-full h-full px-4 md:px-24 pb-16">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold mb-2">Mind-Blowing Things To Do</h2>
                <p className="text-sm text-gray-600">
                Explore the wonders of Borneo through our curated travel experiences.
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                {/* Top Row */}
                <Card title="Islands & Beaches" subtitle="Relax on pristine shores" />
                <Card title="Nature & Adventure" subtitle="Embark on thrilling expeditions" />
                <Card title="Food & Drink" subtitle="Savor Borneo's culinary delights" />
                <Card title="Culture & Heritage" subtitle="Experience traditions and history" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Bottom Row */}
                <Card title="City Excitement" subtitle="Experience urban delights" />
                <Card title="Stay" subtitle="Relax in comfort at top stays" />
                <Card title="Family Fun" subtitle="Create joyful memories together" />
            </div>

            {/* Show All Button */}
            <div className="flex justify-center mt-10">
                <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition">
                    {t("show_all")}
                </button>
            </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[200px]">
            <hr className="border-t border-black opacity-10 w-full" />
        </div>

        {/* Travel Deals Section */}
        <div className="w-full flex justify-center px-4 md:px-24 py-16">
            <div className="w-full max-w-6xl flex flex-col md:flex-row items-center justify-between border rounded-2xl p-6 md:p-10 shadow-sm bg-white gap-6">
                {/* Image Placeholder */}
                <div className="bg-gray-300 h-40 w-40 rounded-lg flex-shrink-0" />

                {/* Text and Button */}
                <div className="flex flex-col md:flex-row items-center justify-between w-full md:ml-8 gap-4">
                    <div className="text-center md:text-left md:flex-1">
                        <h3 className="text-xl md:text-2xl font-bold">Looking for great travel deals?</h3>
                        <p className="text-sm text-gray-500 mt-1">
                        Check out a vast selection of deals and packages from authorised agents.
                        </p>
                    </div>

                    <a href="/deals-packages">
                        <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition flex items-center gap-2">
                            {t("show_all")} Deals & Packages
                            <span className="text-lg"><FaChevronRight /></span>
                        </button>
                    </a>
                </div>
            </div>
        </div>
        
        {/* Partner Spotlight Section */}
        <div className="w-full px-4 md:px-24 py-16">
            <Swiper
                slidesPerView={1}
                centeredSlides={true}
                spaceBetween={30}
                navigation
                pagination={{ clickable: true }}
                modules={[Navigation, Pagination]}
                className="w-full"
            >
                {/* Slide 1 */}
                <SwiperSlide>
                    <div className="bg-gray-200 h-64 flex items-center justify-center text-sm font-medium text-center">
                        Uncover Incredible Travel Deals
                    </div>
                </SwiperSlide>

                {/* Slide 2 */}
                <SwiperSlide>
                    <div className="bg-gray-200 h-64 flex items-center justify-center text-sm font-medium text-center">
                        Exclusive Partner Packages
                    </div>
                </SwiperSlide>

                {/* Slide 3 */}
                <SwiperSlide>
                    <div className="bg-gray-200 h-64 flex items-center justify-center text-sm font-medium text-center">
                        Limited-Time Offers
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>

        {/* Newsletter Subscription Section */}
        <SubscribeNewsletter />

        <Footer />
    </div>
  );
}
