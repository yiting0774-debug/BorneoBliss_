import React from 'react';
import '../css/header.css';
import { FaRegMap } from "react-icons/fa";
import { FaMagnifyingGlass } from "react-icons/fa6";

const Header = () => {
  const links = [
    { text: 'About Borneo', href: '#home', className: 'active' },
    { text: 'Experience', href: '#contact' },
    { text: 'Travel Ideas', href: '#ideas' },
    { text: 'Deals & Packages', href: '#deals' },
    { text: 'Events & Happenings', href: '#events' }
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="header">
      <a href="#default" className="logo flex items-center space-x-2 group relative overflow-hidden">
        <img
          src="src/assets/Logo.svg"
          alt=" "
          height="30"
          className="mr-2"
        />
        <span
          className="opacity-0 -translate-x-5 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
        >
          BorneoBliss
        </span>
      </a>

      <div className="header-right">
        {links.map((link) => (
          <a href={link.href} className={link.className} key={link.text}>
            {link.text}
          </a>
        ))}

        <div onSubmit={handleSearchSubmit}>
          <div className="header-input-wrapper">
            <input type="text" name="search" placeholder="Search" />
            <button type="submit">
              <FaMagnifyingGlass />
            </button>
          </div>
        </div>

        <a href="#">
          <FaRegMap />
        </a>
      </div>
    </div>
  );
};

export default Header;
