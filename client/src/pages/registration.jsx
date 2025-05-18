import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as THREE from "three";
import FOG from "vanta/dist/vanta.fog.min";
import Logo from "../assets/Logo.png";
import Personal from "../assets/personal.png";
import Business from "../assets/business.png";
import { IoClose } from "react-icons/io5";
import Background from "../assets/travel.jpg";
import { useTranslation } from "react-i18next";

export default function Register() {
  const navigate = useNavigate();
  const fogRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (!vantaEffect) {
      setVantaEffect(
        FOG({
            el: fogRef.current,
            THREE: THREE,
            mouseControls: true,
            touchControls: true,
            minHeight: 200.0,
            minWidth: 200.0,
            highlightColor: 0xfaf9f7,
            midtoneColor: 0xf0eeeb,
            lowlightColor: 0xeae8e4,
            baseColor: 0x000000,
            blurFactor: 0.7,
            speed: 1.5,
            zoom: 1.0,
        })       
      );
    }

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return (
    <div className="flex min-h-screen">
        {/* Left Side with background image and fog effect */}
        <div className="w-1/2 relative overflow-hidden">

            {/* Background Image Layer */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${Background})`, filter: "brightness(1.2)", zIndex: 0 }}
            ></div>

            {/* Fog Animation Layer */}
            <div
                ref={fogRef}
                className="absolute inset-0 pointer-events-none"
                style={{ zIndex: 1, opacity: 0.3 }}
            ></div>

            {/* Foreground Content (logo etc.) */}
            <div className="relative z-10 p-6">
                <div className="flex items-center gap-4">
                    <img src={Logo} alt="borneobliss" className="w-[70px] h-[70px]" />
                    <span className="text-white text-2xl font-bold">Borneo Bliss</span>
                </div>
            </div>
        </div>

        {/* Right Side */}
        <div className="w-1/2 bg-[#FFFFF7] flex justify-center relative">
            {/* Close Button */}
            <div
                className="absolute top-6 right-6 cursor-pointer"
                onClick={() => navigate(-1)}
            >
                <IoClose size={28} />
            </div>

            {/* Form Section */}
            <div className="py-20 w-full max-w-md">
                <h3 className="text-4xl font-bold mb-4">{t("register")}</h3>
                <p className="text-gray-600 text-sm mb-4">
                    Ready to explore Borneo? Whether you are planning a personal
                    getaway or organizing a group trip, we have everything you need to
                    get started. Create your account below and begin your journey now.
                </p>

                <div className="text-sm mb-6 text-center">
                    {t("alrdy_register")}{" "}
                    <a
                        href="/login"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                     {t("login").toUpperCase()}
                    </a>
                </div>

                {/* Divider */}
                <div className="flex items-center my-6">
                    <div className="flex-grow border-t border-gray-300" />
                    <span className="mx-4 text-gray-400 text-sm">OR</span>
                    <div className="flex-grow border-t border-gray-300" />
                </div>

                {/* Account Options */}
                <div className="flex gap-4 justify-center mt-6">
                    {/* Personal */}
                    <div className="relative group w-60 h-80">
                        <a
                            href="/personal/registration"
                            className="border border-gray-200 rounded-lg hover:shadow-lg transition bg-white p-4 w-full h-full flex flex-col justify-between"
                        >
                            <div className="text-center">
                            <img
                                src={Personal}
                                alt="personal"
                                className="mx-auto mt-2 mb-2 h-[100px] object-contain"
                            />
                            <p className="font-semibold text-sm pt-20 relative">
                                {t("personal_register")}
                                {/* Tooltip */}
                                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                <span className="relative bg-gray-800 text-white text-xs px-4 py-2 rounded-md shadow-md max-w-[220px] text-center block">
                                    Ideal for individual travelers looking for personal
                                    getaway planning tools.
                                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-800 rotate-45"></span>
                                </span>
                                </span>
                            </p>
                            </div>
                        </a>
                    </div>

                    {/* Business */}
                    <div className="relative group w-60 h-80">
                        <a
                            href="/business/registration"
                            className="border border-gray-200 rounded-lg hover:shadow-lg transition bg-white p-4 w-full h-full flex flex-col justify-between"
                        >
                            <div className="text-center">
                                <img
                                    src={Business}
                                    alt="business"
                                    className="mx-auto mt-2 mb-2 h-[100px] object-contain"
                                />

                                <p className="font-semibold text-sm pt-20 relative">
                                    {t("business_register")}
                                    {/* Tooltip */}
                                    <span className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                        <span className="relative bg-gray-800 text-white text-xs px-4 py-2 rounded-md shadow-md max-w-[220px] text-center block">
                                            Best for travel agencies or companies planning group
                                            trips with extra tools.
                                            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-gray-800 rotate-45"></span>
                                        </span>
                                    </span>
                                </p>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}