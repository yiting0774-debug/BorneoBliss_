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
    <div className="flex justify-between items-center bg-[#d3eeff] px-4 py-2 flex-wrap">
      <a
        href="#default"
        className="flex items-center space-x-2 group relative overflow-hidden text-[25px] font-bold"
      >
        <img src="src/assets/Logo.svg" alt="Logo" className="h-[50px] mr-2" />
        <span className="opacity-0 -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
          BorneoBliss
        </span>
      </a>

      <div className="flex items-center gap-2 flex-wrap">
        {links.map((link) => (
          <a
            key={link.text}
            href={link.href}
            className={`text-black text-sm leading-[18px] text-center px-3 py-2 rounded hover:bg-gray-300 ${link.className || ''}`}
          >
            {link.text}
          </a>
        ))}

        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            name="search"
            placeholder="Search"
            className="pl-4 pr-10 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-500"
          >
            <FaMagnifyingGlass />
          </button>
        </form>

        <a href="#" className="text-black hover:text-blue-500">
          <FaRegMap />
        </a>
      </div>
    </div>
  );
};

export default Header;
