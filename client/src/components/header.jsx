import React, { useEffect, useRef, useState } from "react";
import { FaRegMap } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";
import {
  PiShoppingCartSimple,
  PiDotsThreeVerticalBold,
  PiUserCircle,
  PiGlobeHemisphereWest,
  PiCurrencyDollarSimple,
  PiShareFat,
  PiSignOutBold,
} from "react-icons/pi";
import Logo from "../assets/Logo.png";
import { useTranslation } from "react-i18next";
import Cart from "../components/cart";

const IconLink = ({ icon, href = "/map" }) => (
  <a
    href={href}
    className="w-[36px] h-[36px] flex items-center justify-center text-white"
  >
    {icon}
  </a>
);

const Header = ({ variant = "default" }) => {
  const [active, setActive] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handlePathChange = () => {
      setActive(window.location.pathname);
      if (variant !== "cart") setIsCartOpen(false);
    };

    window.addEventListener("popstate", handlePathChange);
    handlePathChange();

    if (variant === "cart") {
      setIsCartOpen(true);
    }

    return () => window.removeEventListener("popstate", handlePathChange);
  }, [variant]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const defaultLinks = [
    { text: t("about"), href: "/borneo" },
    { text: t("deals"), href: "/deals" },
    { text: t("packages"), href: "/packages" },
    { text: t("Blogs"), href: "/blogs" },
    { text: t("events"), href: "/events" },
  ];

  const Links = [{ text: t("acc"), href: "/account_management" }];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?query=${encodeURIComponent(
        searchQuery.trim()
      )}`;
    }
  };

  const renderUserMenu = () => (
    <div className="relative" ref={userMenuRef}>
      <button
        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
        className="w-[36px] h-[36px] flex items-center justify-center text-white"
      >
        <PiDotsThreeVerticalBold size={24} />
      </button>
      {isUserMenuOpen && (
        <div className="absolute right-0 top-10 w-60 bg-white text-black text-sm rounded-md shadow-xl z-50">
          <a
            href="/orders"
            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
          >
            <PiUserCircle size={18} /> {t("my_bookings")}
          </a>

          <div className="border-t border-gray-200" />

          <div className="px-4 py-2">
            <div className="flex items-center gap-2 font-semibold text-gray-700 mb-1">
              <PiGlobeHemisphereWest size={18} /> {t("language")}
            </div>
            <div className="flex flex-col gap-1 pl-6">
              <button
                onClick={() => i18n.changeLanguage("en")}
                className="text-left hover:underline"
              >
                English
              </button>
              <button
                onClick={() => i18n.changeLanguage("zh")}
                className="text-left hover:underline"
              >
                中文
              </button>
              <button
                onClick={() => i18n.changeLanguage("ms")}
                className="text-left hover:underline"
              >
                Bahasa
              </button>
            </div>
          </div>

          <div className="border-t border-gray-200" />

          <div className="px-4 py-2">
            <div className="flex items-center gap-2 font-semibold text-gray-700 mb-1">
              <PiCurrencyDollarSimple size={18} /> Currency
            </div>
            <div className="flex flex-col gap-1 pl-6">
              <button className="text-left hover:underline">MYR</button>
              <button className="text-left hover:underline">USD</button>
              <button className="text-left hover:underline">SGD</button>
            </div>
          </div>

          <div className="border-t border-gray-200" />

          <a
            href="/invite"
            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
          >
            <PiShareFat size={18} /> {t("inv")}
          </a>

          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/logout";
            }}
            className="flex items-center gap-2 w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
          >
            <PiSignOutBold size={18} />
            {t("logout").toUpperCase()}
          </button>
        </div>
      )}
    </div>
  );

  const renderHeader = () => {
    switch (variant) {
      case "default":
        return (
          <>
            <form onSubmit={handleSearchSubmit} className="relative w-[200px]">
              <input
                type="text"
                name="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("search")}
                className="w-full text-[14px] text-black/50 placeholder:text-black/50 bg-[#FFFDF1] pl-2 pr-9 py-2 rounded-md border border-black/20 outline-none"
              />
              <FaMagnifyingGlass className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4 pointer-events-none" />
            </form>
            <IconLink icon={<FaRegMap size={36} />} />
          </>
        );

      case "register":
      case "shopping":
        return (
          <>
            <button
              onClick={() => setIsCartOpen(true)}
              className="w-[36px] h-[36px] flex items-center justify-center text-white"
            >
              <PiShoppingCartSimple size={24} />
            </button>
            {renderUserMenu()}
          </>
        );

      case "cart":
        return <>{renderUserMenu()}</>;

      default:
        return null;
    }
  };

  const currentLinks = variant === "register" ? Links : defaultLinks;

  return (
    <>
      <div className="flex justify-between items-center bg-[var(--color-royal)] h-[100px] px-5">
        <a
          href="/"
          className="flex items-center gap-x-2 shrink-0 text-[25px] font-bold"
        >
          <img src={Logo} alt="Logo" className="h-[60px]" />
          <span className="text-white">BorneoBliss</span>
        </a>

        <div className="flex items-center gap-8 ml-auto">
          <div className="flex gap-8">
            {currentLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.text}
                  href={link.href}
                  className={`text-[16px] leading-[24px] transition-all duration-150 ${
                    isActive
                      ? "text-[#009DFF] drop-shadow-[0px_4px_4px_rgba(174,107,0,0.62)]"
                      : "text-white"
                  }`}
                >
                  {link.text}
                </a>
              );
            })}
          </div>

          {renderHeader()}
        </div>
      </div>

      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end">
          <div className="w-[400px] bg-white h-full relative shadow-lg overflow-y-auto">
            <button
              onClick={() => setIsCartOpen(false)}
              className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-black"
            >
              &times;
            </button>
            <div className="p-4">
              <Cart onClose={() => setIsCartOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
