  import React, { useEffect, useState, useRef } from "react";
  import { FaRegMap, FaUserCircle } from "react-icons/fa";
  import { CiLogin } from "react-icons/ci";
  import { SiReacthookform } from "react-icons/si";
  import { MdKeyboardArrowDown, MdOutlineHistory } from "react-icons/md";
  import {
    PiShoppingCartSimple,
    PiDotsThreeVerticalBold,
    PiGlobeHemisphereWest,
    PiSignOutBold,
    PiUserCircle,
  } from "react-icons/pi";
  import Logo from "../assets/Logo.png";
  import { useTranslation } from "react-i18next";
  import Cart from "../components/cart";

  const IconLink = ({ icon, href = "/map" }) => (
    <a href={href} className="w-[36px] h-[36px] flex items-center justify-center text-white">
      {icon}
    </a>
  );

  const Header = ({ variant = "default" }) => {
    const [active, setActive] = useState("");
    const [cartOpen, setCartOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const userMenuRef = useRef(null);
    const { t, i18n } = useTranslation();
    const [user, setUser] = useState(null);

    const [cartItems, setCartItems] = useState(() => {
      const stored = localStorage.getItem("cartItems");
      return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    useEffect(() => {
      const checkLoginStatus = () => {
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        const userData = JSON.parse(sessionStorage.getItem("user"));
        if (isLoggedIn && userData) {
          setUser(userData);
        }
      };

      checkLoginStatus();

      const handleStorageChange = () => {
        checkLoginStatus();
      };

      window.addEventListener("storage", handleStorageChange);
      return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    useEffect(() => {
      const handlePathChange = () => {
        setActive(window.location.pathname);
        if (variant !== "cart") setCartOpen(false);
      };
      window.addEventListener("popstate", handlePathChange);
      handlePathChange();
      if (variant === "cart") {
        setCartOpen(false);
      }
      return () => window.removeEventListener("popstate", handlePathChange);
    }, [variant]);

    const defaultLinks = [
      { text: t("about"), href: "/borneo" },
      { text: t("deals"), href: "/deals" },
      { text: t("packages"), href: "/packages" },
      { text: t("blogs"), href: "/blogs" },
      { text: t("events"), href: "/events" },
    ];

    const registerLinks = [{ text: t("acc"), href: "/account_management" }];

    const renderUserDropdown = () => {
      const dropdownClasses = `absolute right-0 mt-2 w-52 rounded-xl shadow-lg overflow-hidden z-50 transition-all duration-300 transform ${
        isUserMenuOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
      }`;

      const commonStyles = "flex items-center gap-2 px-5 py-3 text-sm text-black transition-colors duration-200";
      const hoverStyles = (e, state) =>
        (e.currentTarget.style.backgroundColor = state ? "var(--color-tertiary)" : "transparent");

      return (
        <div className={dropdownClasses} style={{ backgroundColor: "var(--color-quaternary)" }}>
          {!user ? (
            <>
              <a
                href="/login"
                className={commonStyles}
                style={{ borderBottom: "1px solid var(--color-tertiary)" }}
                onMouseEnter={(e) => hoverStyles(e, true)}
                onMouseLeave={(e) => hoverStyles(e, false)}
              >
                <CiLogin size={18} />
                {t("login")}
              </a>
              <a
                href="/registration"
                className={commonStyles}
                onMouseEnter={(e) => hoverStyles(e, true)}
                onMouseLeave={(e) => hoverStyles(e, false)}
              >
                <SiReacthookform size={18} />
                {t("register")}
              </a>
            </>
          ) : (
            <>
              {renderUserMenu()}
            </>
          )}
        </div>
      );
    };

    const renderUserMenu = () => (
      <div className="relative" ref={userMenuRef}>
        <button
          onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          className="w-[36px] h-[36px] rounded-full flex items-center justify-center text-white bg-gray-400 overflow-hidden"
        >
          <FaUserCircle size={36} />
        </button>

        {isUserMenuOpen && (
          <div className="absolute right-0 top-10 w-60 bg-white text-black text-sm rounded-md shadow-xl z-50">
            <a
              href="/Account_info"
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
            >
              <PiUserCircle size={18} /> {t("My Account")}
            </a>
            <a
              href="/history"
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
            >
              <PiUserCircle size={18} /> {t("Bookings")}
            </a>
            <a
              href="/Payments"
              className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100"
            >
              <PiUserCircle size={18} /> {t("Payments")}
            </a>

            <div className="border-t border-gray-200 my-1" />

            <div className="px-4 py-2">
              <div className="flex items-center gap-2 font-semibold text-gray-700 mb-1">
                <PiGlobeHemisphereWest size={18} /> {t("language")}
              </div>
              <div className="flex flex-col gap-1 pl-6">
                <button onClick={() => { i18n.changeLanguage("en"); localStorage.setItem("lng", "en"); }} className="text-left hover:underline">English</button>
                <button onClick={() => { i18n.changeLanguage("zh"); localStorage.setItem("lng", "zh"); }} className="text-left hover:underline">中文</button>
                <button onClick={() => { i18n.changeLanguage("bm"); localStorage.setItem("lng", "bm"); }} className="text-left hover:underline">Bahasa</button>
              </div>
            </div>

            <div className="border-t border-gray-200 my-1" />

            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = "/logout";
              }}
              className="flex items-center gap-2 w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
            >
              <PiSignOutBold size={18} /> {t("logout").toUpperCase()}
            </button>
          </div>
        )}
      </div>
    );

    const renderHeader = () => {
      switch (variant) {
        case "default":
          return (
            <div className="flex items-center gap-4">
              {/* Map Icon Link */}
              <IconLink icon={<FaRegMap size={36} />} />

              {/* Conditional User Menu */}
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`flex items-center justify-center rounded-full text-white transition duration-200 ${
                    user ? 'gap-2 px-4' : 'w-10 h-10'
                  }`}
                  style={{ backgroundColor: "var(--color-primary)" }}
                  aria-haspopup="true"
                  aria-expanded={isUserMenuOpen}
                >
                  {user ? (
                    <span className="text-sm font-medium">{user.name || user.email}</span>
                  ) : (
                    <FaUserCircle size={24} />
                  )}
                </button>

                {/* Dropdown or Logged-in Menu */}
                {user ? renderUserMenu() : renderUserDropdown()}
              </div>
            </div>
          );

        case "register":
        case "shopping":
          return (
            <div className="flex items-center gap-6">
              <button
                onClick={() => setCartOpen(true)}
                className="w-[36px] h-[36px] flex items-center justify-center text-white"
                aria-label="Open cart"
              >
                <PiShoppingCartSimple size={32} />
              </button>
              {renderUserMenu()}
            </div>
          );

        case "cart":
          return <div className="flex items-center">{renderUserMenu()}</div>;

        default:
          return null;
      }
    };

    const currentLinks = variant === "register" ? registerLinks : defaultLinks;

    return (
      <>
        <div className="flex justify-between items-center bg-[var(--color-primary)] h-[100px] px-5">
          <a href="/" className="flex items-center gap-x-2 shrink-0 text-[25px] font-bold">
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

        {cartOpen && (
          <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end">
            <div className="w-[400px] bg-white h-full relative shadow-lg overflow-y-auto">
              <button
                onClick={() => setCartOpen(false)}
                className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-black"
              >
                &times;
              </button>
              <div className="p-4">
                <Cart
                  isOpen={cartOpen}
                  onClose={() => setCartOpen(false)}
                  cartItems={cartItems}
                  setCartItems={setCartItems}
                />
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  export default Header;
