'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/src/config/site';
import './Navbar.css';

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <Link href="/" className="logo-link">
          <div className="logo-container">
            <span className="logo-icon">{'</>'}</span>
            <span className="logo-text">{siteConfig.logoPrimary}</span>
            <span className="logo-badge">{siteConfig.logoSecondary}</span>
          </div>
        </Link>
      </div>
      
      <div className="nav-links">
        {siteConfig.navLinks.map((link, index) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              key={index} 
              href={link.href} 
              className={`nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
