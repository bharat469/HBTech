import React from 'react';
import { siteConfig } from '@/src/config/site';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      {/* Dynamic Background Effects */}
      <div className="hero-glow" />
      <div className="hero-dots bg-dot-grid" />
      
      <div className="badge">
        <span className="badge-text">{siteConfig.hero.badge}</span>
      </div>
      
      <h1 className="hero-title">
        {siteConfig.hero.titlePrimary} <span className="gradient-text">{siteConfig.hero.titleGradient}</span> <br /> {siteConfig.hero.titleSecondary}
      </h1>
      
      <p className="hero-description">
        {siteConfig.hero.description}
      </p>
      
      <div className="hero-actions">
        <button className="btn-primary">
          Start Your Project
          <span className="arrow">→</span>
        </button>
        <button className="btn-secondary">
          View Portfolio
          <span className="arrow">→</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
