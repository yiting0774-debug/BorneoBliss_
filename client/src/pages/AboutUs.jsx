import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiChevronLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import missionImg from "../assets/mission.png";
import visionImg from "../assets/vision.webp";
import us from "../assets/us.png";
import Footer from "../components/footer";

const AboutUs = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const usRef = useRef(null);
  const [showUs, setShowUs] = useState(false);
  const aboutus = t("aboutus", { returnObjects: true });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowUs(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    const currentRef = usRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  return (
    <div className="bg-gradient-to-b from-white via-[#f5f5f5] to-white text-gray-800">
      {/* Return Button */}
      <div className="px-6 pt-6 max-w-6xl mx-auto text-left">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[var(--color-primary)] hover:text-[var(--color-secondary)] text-lg transition-colors"
          aria-label="Back"
        >
          <FiChevronLeft className="text-2xl" />
          <span className="font-medium">Back</span>
        </button>
      </div>

      {/* Intro */}
      <div className="px-6 py-16 max-w-6xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold mb-6 text-[var(--color-primary)]">
          {aboutus[0]?.section}
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {aboutus[0]?.intro}
        </p>
      </div>

      <div className="px-6 py-10 max-w-5xl mx-auto space-y-16">
        {/* Our Mission */}
        <section className="relative">
          <img
            src={missionImg}
            alt="Mission"
            className="w-28 h-28 absolute -top-18 -left-6 z-20 opacity-0 animate-slide-down"
          />
          <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition-shadow relative z-10">
            <h2 className="text-3xl font-bold text-[var(--color-secondary)] mb-4">
              {aboutus[1]?.section}
            </h2>
            <p className="text-base text-gray-700">{aboutus[1]?.text}</p>
          </div>
        </section>

        {/* Our Vision */}
        <section className="relative">
          <img
            src={visionImg}
            alt="Vision"
            className="w-28 h-28 absolute -top-14 -left-6 z-20 opacity-0 animate-slide-down"
          />
          <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition-shadow relative z-10">
            <h2 className="text-3xl font-bold text-[var(--color-secondary)] mb-4">
              {aboutus[2]?.section}
            </h2>
            <p className="text-base text-gray-700">{aboutus[2]?.text}</p>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="relative">
          <img
            ref={usRef}
            src={us}
            alt="Why Us?"
            className={`w-32 h-32 absolute -bottom-10 -right-12 z-20 transition-all duration-700 ease-out transform ${
              showUs ? "opacity-100 animate-slide-down" : "opacity-0 translate-y-4"
            }`}
          />
          <div className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition-shadow relative z-10">
            <h2 className="text-3xl font-bold text-[var(--color-secondary)] mb-6">
              {aboutus[3]?.section}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-base">
              {aboutus[3]?.bullets?.map((item, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-[var(--color-primary)] text-lg">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <Footer bare />
    </div>
  );
};

export default AboutUs;