import React from 'react';
import { FaRegMap } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";

const Header = () => {
  const links = [
    { text: 'About Borneo', href: '#home', className: 'text-black bg-gray-300 rounded' },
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

      {/* Right section */}
      <div className="flex items-center flex-wrap">
        {/* Nav links group */}
        <div className="flex flex-wrap">
          {links.map((link) => (
            <a
              key={link.text}
              href={link.href}
              className={`text-black text-sm leading-[18px] text-center rounded hover:bg-gray-300 ${link.className || ''}`}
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
            className="w-full rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <FaMagnifyingGlass
            className="absolute right-[10px] top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"
          />
        </form>

        {/* Map icon */}
        <a href="#" className="text-black hover:text-blue-500 text-lg">
          <FaRegMap />
        </a>
      </div>
    </div>
  );
};

export default Header;
