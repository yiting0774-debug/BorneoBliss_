import React, { useEffect, useState } from "react";
import { FaRegMap } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { PiShoppingCartSimple, PiDotsThreeVerticalBold } from "react-icons/pi";
import Logo from "../assets/Logo.png";
import { useTranslation } from "react-i18next";

const IconLink = ({ icon, href = "/map" }) => (
  <a
    href={href}
    className="w-[36px] h-[36px] flex items-center justify-center text-white"
  >
    {icon}
  </a>
);

const Header = ({ variant = 'default' }) => {
  const [active, setActive] = useState('');
  const { t } = useTranslation();

  useEffect(() => {
    const handlePathChange = () => setActive(window.location.pathname);
    window.addEventListener('popstate', handlePathChange);
    handlePathChange();
    return () => window.removeEventListener('popstate', handlePathChange);
  }, []);

  const defaultLinks = [
    { text: t("about"), href: '/borneo' },
    { text: t("exp"), href: '/experience' },
    { text: t("ideas"), href: '/travel-ideas' },
    { text: `${t("deals")} & ${t("packages")}`, href: '/deals-packages' },
    { text: t("events"), href: '/events' }
  ];

  const Links = [
    { text: t("home"), href: '/' },
    { text: t("acc"), href: '/account' }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const renderHeader = () => {
    switch (variant) {
      case 'default':
        return (
          <>
            <form onSubmit={handleSearchSubmit} className="relative w-[200px]">
              <input
                type="text"
                name="search"
                placeholder={t("search")}
                className="w-full text-[14px] text-black/50 placeholder:text-black/50 bg-[#FFFDF1] pl-2 pr-9 py-2 rounded-md border border-black/20 outline-none"
              />
              <FaMagnifyingGlass className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4 pointer-events-none" />
            </form>
            <IconLink icon={<FaRegMap size={36} />} />
          </>
        );

      case 'register':
        return (
          <>
            <IconLink icon={<PiShoppingCartSimple size={24} color="white" />} />
            <IconLink icon={<PiDotsThreeVerticalBold size={24} color="white" />} />
          </>
        );

      case 'shopping':
        return (
          <>
            <IconLink icon={<PiShoppingCartSimple size={24} />} />
            <IconLink icon={<FaRegMap size={24} />} />
          </>
        );

      case 'cart':
        return (
          <>
            <IconLink icon={<PiDotsThreeVerticalBold size={24} />} />
          </>
        );

      default:
        return null;
    }
  };

  const currentLinks = variant === 'register' ? Links : defaultLinks;

  return (
    <div className="flex justify-between items-center bg-[#4347AE] h-[100px] px-5">
      {/* Logo */}
      <a href="/" className="flex items-center gap-x-2 shrink-0 text-[25px] font-bold">
        <img src={Logo} alt="Logo" className="h-[60px]" />
        <span className="text-white">BorneoBliss</span>
      </a>

      {/* Navbar */}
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
                    ? 'text-[#009DFF] drop-shadow-[0px_4px_4px_rgba(174,107,0,0.62)]'
                    : 'text-white'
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
  );
};

export default Header;
