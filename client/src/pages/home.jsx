import React, { useEffect } from "react";
import axios from "axios";
import Header from "../components/header";
import Footer from "../components/footer";
import { FaChevronRight } from "react-icons/fa";
import "swiper/css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

export default function Home() {
  useEffect(() => {
    axios.get('http://localhost:5174/')
      .then((res) => {
        console.log(res.data.message);
      })
      .catch((err) => {
        console.error("Backend error:", err);
      });
  }, []);

  return (
    <div className="bg-[#FFFFF7]">
      <Header variant="default" />

      {/* Main Section */}
      <div className="relative w-full">
        <img
          src="src/assets/td1.jpg"
          className="w-full h-full object-cover"
          alt="Borneo landscape"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white px-4 text-center">
          <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">
            Discover the Beauty of Borneo
          </h1>
          <p className="text-lg mb-6 max-w-xl drop-shadow">
            Explore the wonders of Borneo through our curated travel experiences.
          </p>
          <button 
            className="bg-[#F47700] hover:bg-transparent hover:border-2 border-amber-600 hover:text-[#f47700] text-white font-semibold py-2 px-6 rounded inline-flex items-center shadow-md"
        >
            Discover More
            <FaChevronRight className="ml-2" />
          </button>
        </div>
      </div>

      {/* Slider */}
      <div className="relative w-full h-full">
        <Swiper 
            spaceBetween={30}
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
            className="mySwiper"
        >
            <SwiperSlide>hELLO</SwiperSlide>
            <SwiperSlide>hELLO2</SwiperSlide>
            <SwiperSlide>hELLO3</SwiperSlide>
        </Swiper>
      </div>
      <Footer />
    </div>
  );
}
