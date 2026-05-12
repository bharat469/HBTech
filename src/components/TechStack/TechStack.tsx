import React from 'react';
import { siteConfig } from '@/src/config/site';
import './TechStack.css';

const TechStack = () => {
  return (
    <section className="tech-stack">
      <div className="tech-header">
        <h2 className="tech-title">Technology Stack</h2>
        <p className="tech-subtitle">Tools and platforms we master</p>
      </div>
      <div className="tech-grid">
        {siteConfig.techStack.map((tech, index) => (
          <span key={index} className="tech-badge">
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
};

export default TechStack;
