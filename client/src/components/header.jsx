import React from 'react';
import '../css/header.css';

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
      <a href="#default" className="logo">
         <img src="/assets/Logo.png" alt=" " height="30" style={{ marginRight: '10px' }} />
      BorneoBliss
      </a>

      <div className="header-right">
        {links.map((link) => (
          <a href={link.href} className={link.className} key={link.text}>
            {link.text}
          </a>
        ))}

        <form onSubmit={handleSearchSubmit}>
          <div className="header-input-wrapper">
            <input type="text" name="search" placeholder="Search..." />
            <i className="fa fa-search search-icon"></i>
          </div>
        </form>

        <a href="#">
          <i className="far fa-map"></i>
        </a>
      </div>
    </div>
  );
};

export default Header;
