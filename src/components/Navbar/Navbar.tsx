import React from 'react';
import { siteConfig } from '@/src/config/site';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <div className="logo-container">
          <span className="logo-icon">{'</>'}</span>
          <span className="logo-text">{siteConfig.logoPrimary}</span>
          <span className="logo-badge">{siteConfig.logoSecondary}</span>
        </div>
      </div>
      
      <div className="nav-links">
        {siteConfig.navLinks.map((link, index) => (
          <a key={index} href={link.href} className={`nav-link ${index === 0 ? 'active' : ''}`}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
