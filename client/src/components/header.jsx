import React from 'react';
import { FaRegMap } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";

const Header = () => {
  const links = [
    { text: 'About Borneo', href: '#home', className: 'text-[#009DFF] shadow-sm' },
    { text: 'Experience', href: '#contact' },
    { text: 'Travel Ideas', href: '#ideas' },
    { text: 'Deals & Packages', href: '#deals' },
    { text: 'Events & Happenings', href: '#events' }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="flex justify-between items-center bg-[#d3eeff] flex-wrap">
      {/* Logo */}
      <a
        href="#default"
        className="flex items-center space-x-2 group relative overflow-hidden text-[25px] font-bold"
      >
        <img src="src/assets/Logo.svg" alt="Logo" className="h-[50px] mr-2" />
        <span className="opacity-0 -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
          BorneoBliss
        </span>
      </a>

      <div className="flex items-center gap-[40px] w-[941px] h-[36px] bg-[#D3EEFF]">
        {/* Nav tabs */}
        <div className="flex gap-[40px]">
          {links.map((link) => (
            <a
              key={link.text}
              href={link.href}
              className={`text-[16px] leading-[24px] ${
                link.active
                  ? 'text-[#009DFF] text-shadow-custom'
                  : 'text-black'
              } ${link.className || ''}`}
            >
              {link.text}
            </a>
          ))}
        </div>

        {/* Search bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-[200px]">
          <input
            type="text"
            name="search"
            placeholder="Search"
            className="w-full text-[14px] text-black/50 placeholder:text-black/50 bg-[#FFFDF1] pl-2 pr-9 py-2 rounded-md border border-black/20 outline-none"
          />
          <FaMagnifyingGlass className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 w-4 h-4 pointer-events-none" />
        </form>
      </div>

      {/* Map Icon */}
      <a 
        href="#" 
        className="w-[36px] h-[36px] flex items-center justify-center text-black hover:text-blue-600"
      >
        <FaRegMap className="w-5 h-5" />
      </a>
    </div>
  );
};

export default Header;
