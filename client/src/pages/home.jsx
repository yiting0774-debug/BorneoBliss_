import React, { useEffect, useState } from "react";
import Header from "../components/header";
import Footer from "../components/footer";
import { FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { useTranslation } from "react-i18next";
import ScrollToTopButton from "../components/scroll2TopButton";
import Chatbot from "../components/chatbot";
import main from "../assets/bird.webp";
import slide1 from "../assets/welcome.png";
import slide2 from "../assets/flag.jpg";
import slide3 from "../assets/td1.jpg";

export default function Home() {
  const { t } = useTranslation();
  const [variant, setVariant] = useState("default");

  useEffect(() => {
    // Check if user is logged in
    const checkLoginStatus = () => {
      const token = localStorage.getItem("token");
      const isLoggedIn = !!token;
      setVariant(isLoggedIn ? "cart" : "default");
    };

    // Check immediately on component mount
    checkLoginStatus();

    // Also check when localStorage changes (in case login happens in another tab)
    const handleStorageChange = () => {
      checkLoginStatus();
    };

    window.addEventListener("storage", handleStorageChange);

    // Cleanup
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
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
    <div className="bg-[var(--color-quaternary)]">
      <Header variant={variant} />

      {/* Hero Section */}
      <div className="relative w-full min-h-[90vh] overflow-hidden">
        {/* Background Image */}
        <img
          src={main}
          alt="Borneo landscape"
          className="w-full h-full object-cover absolute inset-0 z-0"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-transparent z-10" />

        {/* Text Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 z-20">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white drop-shadow-md leading-tight font-heading">
            Discover the Beauty of Borneo
          </h1>
          <p className="mt-4 text-base md:text-xl text-white max-w-2xl drop-shadow-sm font-body">
            Explore the wonders of Borneo through our curated travel experiences.
          </p>
          <button className="mt-6 bg-[#F47700] hover:bg-white hover:text-[#F47700] border-2 border-[#F47700] text-white font-accent py-2 px-6 rounded-full transition-all duration-300 shadow-md">
            {t("discover_more")}
            <FaChevronRight className="inline-block ml-2" />
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-[200px]">
      </div>

      {/* Slider */}
      <div className="relative w-full max-w-screen-xl mx-auto h-[500px] flex justify-center items-center">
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
          className="w-full h-full"
        >
          <SwiperSlide>
            <img
              src={slide1}
              alt="Welcome"
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              src={slide2}
              alt="flag"
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
          <SwiperSlide>
            {/* <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/zmKArz1An1A?si=fLLmaH2CZkhjrIS7"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full"
            ></iframe> */}
            <img
              src={slide3}
              alt="flag"
              className="w-full h-full object-cover"
            />
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Divider */}
      <div className="w-full h-[160px]">
        <hr className="border-t border-black opacity-10 w-full mt-6" />
      </div>

      {/* Destination Section */}
      <div className="relative w-full h-full px-4 md:px-24 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-heading font-bold mb-2">Featured Destinations</h2>
          <p className="text-sm text-gray-600">
            Explore the wonders of Borneo through our curated travel
            experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="rounded overflow-hidden shadow border flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <img
                src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/124065353.jpg?k=01024598fca1ea49ce8f320543f9e778603f4e3e7565005dc5dcde28e9114b21&o=&hp=1"
                alt="Rainforest Retreat"
                className="absolute h-full w-full object-cover"
              />
            </div>
            <div className="p-4 flex-grow flex flex-col items-center justify-center text-center">
              <h3 className="font-medium text-lg">Rainforest Retreat</h3>
              <p className="font-bold text-gray-600">Sarawak, Malaysia</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded overflow-hidden shadow border flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1SycoGaPApyFKL3Tw-bNYnbKg1mvGr0RqxiFhZa2MDSuKXji52vRU6ZMvGZ2QcBCv4nA&usqp=CAU"
                alt="Tropical Paradise"
                className="absolute h-full w-full object-cover"
              />
            </div>
            <div className="p-4 flex-grow flex flex-col items-center justify-center text-center">
              <h3 className="font-medium text-lg">Tropical Paradise</h3>
              <p className="font-bold text-gray-600">Sabah, Malaysia</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded overflow-hidden shadow border flex flex-col h-full">
            <div className="relative aspect-video overflow-hidden">
              <img
                src="https://i.insider.com/5b475b6e7708e9527c3c5b54?width=853&format=jpeg"
                alt="Heritage Trail"
                className="absolute h-full w-full object-cover"
              />
            </div>
            <div className="p-4 flex-grow flex flex-col items-center justify-center text-center">
              <h3 className="font-medium text-lg">Heritage Trail</h3>
              <p className="font-bold text-gray-600">Brunei</p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-[200px]">
        <hr className="border-t border-black opacity-10 w-full" />
      </div>

      {/* Things To Do Section */}
      <div className="relative w-full h-full px-4 md:px-24 pb-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-heading font-bold mb-2">Mind-Blowing Things To Do</h2>
          <p className="text-sm text-gray-600">
            Explore the wonders of Borneo through our curated travel
            experiences.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
          {/* Top Row */}
          <div className="card">
            <img
              src="data:image/jpeg;base64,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"
              alt="Islands & Beaches"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Islands & Beaches</h3>
              <p className="text-gray-600">Relax on pristine shores</p>
            </div>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
              alt="Nature & Adventure"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Nature & Adventure</h3>
              <p className="text-gray-600">Embark on thrilling expeditions</p>
            </div>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
              alt="Food & Drink"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Food & Drink</h3>
              <p className="text-gray-600">Savor Borneo's culinary delights</p>
            </div>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
              alt="Culture & Heritage"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Culture & Heritage</h3>
              <p className="text-gray-600">Experience traditions and history</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bottom Row */}
          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
              alt="City Excitement"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">City Excitement</h3>
              <p className="text-gray-600">Experience urban delights</p>
            </div>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
              alt="Stay"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Stay</h3>
              <p className="text-gray-600">Relax in comfort at top stays</p>
            </div>
          </div>

          <div className="card">
            <img
              src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80"
              alt="Family Fun"
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold text-lg">Family Fun</h3>
              <p className="text-gray-600">Create joyful memories together</p>
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-[200px]">
        <hr className="border-t border-black opacity-10 w-full" />
      </div>

      {/* Partner Spotlight Section */}
      {/* <div className="w-full px-4 md:px-24 py-16">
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
          {/* <SwiperSlide>
            <div className="bg-gray-200 h-64 flex items-center justify-center text-sm font-medium text-center">
              Uncover Incredible Travel Deals
            </div>
          </SwiperSlide> */}

          {/* Slide 2 */}
          {/* <SwiperSlide>
            <div className="bg-gray-200 h-64 flex items-center justify-center text-sm font-medium text-center">
              Exclusive Partner Packages
            </div>
          </SwiperSlide> */}

          {/* Slide 3 */}
          {/* <SwiperSlide>
            <div className="bg-gray-200 h-64 flex items-center justify-center text-sm font-medium text-center">
              Limited-Time Offers
            </div>
          </SwiperSlide>
        </Swiper>
      </div> */}
      
      <div className="fixed bottom-6 right-6 z-[1001]">
        <ScrollToTopButton />
      </div>
      <Chatbot />

      <Footer />
    </div>
  );
}