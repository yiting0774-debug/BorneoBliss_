import { useEffect, useRef, useState } from "react";
import { FaChevronUp } from "react-icons/fa";

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [bottomOffset, setBottomOffset] = useState("24px");
  const progressRef = useRef(null);

  const radius = 60;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const path = progressRef.current;

    if (path) {
      path.style.strokeDasharray = `${circumference}`;
      path.style.strokeDashoffset = `${circumference}`;
      path.style.transition = "stroke-dashoffset 0.2s linear";
    }

    const updateProgress = () => {
      const scroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? (scroll / height) * circumference : 0;

      if (path) {
        path.style.strokeDashoffset = `${circumference - progress}`;
      }

      setIsVisible(scroll > 50);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, [circumference]);

  useEffect(() => {
    const checkChatbot = () => {
      const chatbot = document.querySelector("df-messenger");
      setBottomOffset(chatbot ? "96px" : "24px");
    };

    checkChatbot();

    // Detect dynamically added chatbot
    const observer = new MutationObserver(checkChatbot);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      style={{ bottom: bottomOffset, right: "24px" }}
      className={`fixed z-[1001] h-[50px] w-[50px] rounded-full shadow-inner border-2 border-black/20 transition-all duration-200 ${
        isVisible ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-4"
      }`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <div className="relative w-full h-full cursor-pointer group">
        <div className="absolute inset-0 z-10 flex items-center justify-center text-[18px] font-bold text-[#1f2029] transition-opacity duration-200">
          <FaChevronUp />
        </div>
        <div className="absolute inset-0 z-20 flex items-center justify-center text-[18px] font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-br from-[#da2c4d] to-[#f8ab37] bg-clip-text text-transparent">
          <FaChevronUp />
        </div>
        <svg className="absolute inset-0 rotate-[-90deg]" viewBox="-2 -2 104 104">
          <path
            ref={progressRef}
            d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
            fill="none"
            stroke="#1f2029"
            strokeWidth="6"
          />
        </svg>
      </div>
    </div>
  );
}