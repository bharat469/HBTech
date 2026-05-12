import React from 'react';
import { siteConfig } from '@/src/config/site';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <h2 className="cta-title">{siteConfig.cta.title}</h2>
        <p className="cta-subtitle">{siteConfig.cta.subtitle}</p>
        <button className="cta-btn">
          {siteConfig.cta.buttonText}
          <span>→</span>
        </button>
      </div>
    </section>
  );
};

export default CTA;
