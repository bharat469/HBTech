import React from 'react';
import { siteConfig } from '@/src/config/site';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-icon">{'</>'}</span>
            <span className="footer-logo-text">{siteConfig.name}</span>
          </div>
          <p className="footer-description">{siteConfig.description}</p>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <div className="footer-links-list">
            {siteConfig.navLinks.map((link, i) => (
              <a key={i} href={link.href} className="footer-link-item">{link.label}</a>
            ))}
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Connect</h4>
          <div className="footer-contact-list">
            <p className="footer-contact-item">{siteConfig.contact.email}</p>
            <p className="footer-contact-item">{siteConfig.contact.phone}</p>
            <p className="footer-contact-item">{siteConfig.contact.address}</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p className="footer-copyright">{siteConfig.footer.copyright}</p>
      </div>
    </footer>
  );
};

export default Footer;
