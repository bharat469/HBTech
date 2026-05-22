import React from 'react';
import { siteConfig } from '@/src/config/site';
import './Services.css';

const ServiceHero = () => {
  const { servicesHero } = siteConfig;

  return (
    <section className="services-hero">
      <div className="services-hero-content">
        <h1 className="services-hero-title">
          {servicesHero.title} <span className="gradient-text">{servicesHero.titleGradient}</span>
        </h1>
        <p className="services-hero-subtitle">{servicesHero.subtitle}</p>
      </div>
      <div className="services-hero-glow"></div>
    </section>
  );
};

export default ServiceHero;
