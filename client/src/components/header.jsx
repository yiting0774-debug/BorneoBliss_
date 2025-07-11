import React, { useEffect, useState, useRef } from "react";
import { FaUserCircle } from "react-icons/fa";
import { MdOutlineSell, MdOutlinePayment } from "react-icons/md";
import {
  PiShoppingCartSimple,
  PiGlobeHemisphereWest,
  PiSignOutBold,
  PiUserCircle,
} from "react-icons/pi";
import { CiLogin } from "react-icons/ci";
import { SiReacthookform } from "react-icons/si";
import Logo from "../assets/Logo.png";
import { useTranslation } from "react-i18next";
import Cart from "../components/cart";

const Header = ({ variant = "default" }) => {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const cartRef = useRef([]);
  const userMenuRef = useRef(null);

  // Keep cartRef in sync with cartItems
  useEffect(() => {
    cartRef.current = cartItems;
  }, [cartItems]);

  useEffect(() => {
    const loadCartItems = () => {
      try {
        const stored = localStorage.getItem("cartItems");
        const parsed = stored ? JSON.parse(stored) : [];

        const current = JSON.stringify(cartRef.current);
        const newParsed = JSON.stringify(parsed);

        if (current !== newParsed) {
          setCartItems(parsed.map(item => ({
            ...item,
            quantity: Number(item.quantity) || 1,
          })));
        }
      } catch (err) {
        console.error("Failed to load cartItems:", err);
      }
    };

    loadCartItems();
    window.addEventListener("cart_updated", loadCartItems);
    window.addEventListener("storage", loadCartItems);
    return () => {
      window.removeEventListener("cart_updated", loadCartItems);
      window.removeEventListener("storage", loadCartItems);
    };
  }, []);

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const res = await fetch("http://localhost:5174/user/profile", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.success && data.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Failed to fetch user profile:", err);
        setUser(null);
      }
    };

    checkLoginStatus();
    window.addEventListener("storage", checkLoginStatus);
    return () => window.removeEventListener("storage", checkLoginStatus);
  }, []);

  useEffect(() => {
    const updatePath = () => {
      setActive(window.location.pathname);
      if (variant !== "cart") setCartOpen(false);
    };
    updatePath();
    window.addEventListener("popstate", updatePath);
    return () => window.removeEventListener("popstate", updatePath);
  }, [variant]);

  const defaultLinks = [
    { text: t("about"), href: "/borneo" },
    { text: t("deals"), href: "/deals" },
    { text: t("packages"), href: "/packages" },
    { text: t("blogs"), href: "/blogs" },
    { text: t("events"), href: "/events" },
  ];

  const renderUserMenu = () => (
    <div className="relative" ref={userMenuRef}>
      <button
        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
        className="w-[36px] h-[36px] rounded-full flex items-center justify-center overflow-hidden bg-gray-400 text-white text-lg font-bold uppercase"
      >
        {user?.profile_picture ? (
          <img
            src={
              user.profile_picture.startsWith("http")
                ? user.profile_picture
                : `http://localhost:5174${user.profile_picture}`
            }
            alt="Profile"
            className="w-full h-full object-cover"
          />
        ) : user && typeof user.name === "string" && user.name.trim() ? (
          user.name.charAt(0)
        ) : user && typeof user.email === "string" && user.email.trim() ? (
          user.email.charAt(0)
        ) : (
          <FaUserCircle size={28} />
        )}
      </button>

      {isUserMenuOpen && (
        <div className="absolute right-0 top-10 w-60 bg-white text-black text-sm rounded-md shadow-xl z-50">
          <div className="px-4 py-3 border-b border-gray-200">
            <p className="font-medium text-base text-gray-800">{user?.name || user?.email}</p>
            <p className="text-xs text-gray-500">{t("loggedInAs")}</p>
          </div>
          <a href="/Account_info" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
            <PiUserCircle size={18} /> {t("My Account")}
          </a>
          <a href="/history" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
            <MdOutlineSell size={18} /> {t("Bookings")}
          </a>
          <a href="/Payments" className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100">
            <MdOutlinePayment size={18} /> {t("Payments")}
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
          <button onClick={() => {
            localStorage.clear();
            sessionStorage.clear();
            window.location.href = "/logout";
          }} className="flex items-center gap-2 w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100">
            <PiSignOutBold size={18} /> {t("logout").toUpperCase()}
          </button>
        </div>
      )}
    </div>
  );

  const renderHeader = () => {
    const isGuest = !user;

    switch (variant) {
      case "default":
        return (
          <div className="flex items-center gap-4">
            {isGuest ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="w-[36px] h-[36px] rounded-full flex items-center justify-center overflow-hidden bg-gray-400 text-white"
                >
                  <FaUserCircle size={36} />
                </button>
                {isUserMenuOpen && (
                  <div
                    className={`absolute right-0 mt-2 w-52 rounded-xl shadow-lg overflow-hidden z-50 transition-all duration-300 transform ${
                      isUserMenuOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
                    }`}
                    style={{ backgroundColor: "var(--color-quaternary)" }}
                  >
                    <a
                      href="/login"
                      className="flex items-center gap-2 px-5 py-3 text-sm text-black hover:bg-[var(--color-tertiary)] border-b"
                    >
                      <CiLogin size={18} />
                      {t("login")}
                    </a>
                    <a
                      href="/registration"
                      className="flex items-center gap-2 px-5 py-3 text-sm text-black hover:bg-[var(--color-tertiary)]"
                    >
                      <SiReacthookform size={18} />
                      {t("register")}
                    </a>
                  </div>
                )}
              </div>
            ) : (
              renderUserMenu()
            )}
          </div>
        );

      case "register":
      case "shopping":
        return (
          <div className="flex items-center gap-6">
            <button
              onClick={() => setCartOpen(true)}
              className="relative w-[44px] h-[40px] flex items-center justify-center text-white"
              aria-label="Open cart"
            >
              <PiShoppingCartSimple size={32} />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-800 text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>
            {isGuest ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="w-[36px] h-[36px] rounded-full flex items-center justify-center overflow-hidden bg-gray-400 text-white"
                >
                  <FaUserCircle size={36} />
                </button>
                {isUserMenuOpen && (
                  <div
                    className={`absolute right-0 mt-2 w-52 rounded-xl shadow-lg overflow-hidden z-50 transition-all duration-300 transform ${
                      isUserMenuOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
                    }`}
                    style={{ backgroundColor: "var(--color-quaternary)" }}
                  >
                    <a
                      href="/login"
                      className="flex items-center gap-2 px-5 py-3 text-sm text-black hover:bg-[var(--color-tertiary)] border-b"
                    >
                      <CiLogin size={18} />
                      {t("login")}
                    </a>
                    <a
                      href="/registration"
                      className="flex items-center gap-2 px-5 py-3 text-sm text-black hover:bg-[var(--color-tertiary)]"
                    >
                      <SiReacthookform size={18} />
                      {t("register")}
                    </a>
                  </div>
                )}
              </div>
            ) : renderUserMenu()}
          </div>
        );

      case "cart":
        return <div className="flex items-center">{isGuest ? renderHeader("default") : renderUserMenu()}</div>;

      default:
        return null;
    }
  };

  return (
    <>
      <div className="flex justify-between items-center bg-[var(--color-primary)] h-[100px] px-5">
        <a href="/" className="flex items-center gap-x-2 shrink-0 text-[25px] font-bold">
          <img src={Logo} alt="Logo" className="h-[60px]" />
          <span className="text-white">BorneoBliss</span>
        </a>

        <div className="flex items-center gap-8 ml-auto">
          <div className="flex gap-8">
            {defaultLinks.map((link) => (
              <a
                key={link.text}
                href={link.href}
                className={`text-[16px] leading-[24px] transition-all duration-150 ${
                  active === link.href
                    ? "text-[#009DFF] drop-shadow-[0px_4px_4px_rgba(174,107,0,0.62)]"
                    : "text-white"
                }`}
              >
                {link.text}
              </a>
            ))}
          </div>
          {renderHeader()}
        </div>
      </div>

      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex justify-end">
          <div className="w-[400px] bg-white h-full relative shadow-lg overflow-y-auto">
            <button onClick={() => setCartOpen(false)} className="absolute top-4 right-4 text-2xl text-gray-600 hover:text-black">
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
