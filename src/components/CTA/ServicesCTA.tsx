import React from 'react';
import { siteConfig } from '@/src/config/site';
import './ServicesCTA.css';

const ServicesCTA = () => {
  const { servicesCTA } = siteConfig;

  return (
    <section className="services-cta">
      <div className="services-cta-content">
        <h2 className="services-cta-title">{servicesCTA.title}</h2>
        <p className="services-cta-subtitle">{servicesCTA.subtitle}</p>
        <button className="services-cta-button">
          {servicesCTA.buttonText}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default ServicesCTA;
