import React from 'react';
import { siteConfig } from '@/src/config/site';
import './EngagementModels.css';

const EngagementModels = () => {
  const { engagementModels } = siteConfig;

  return (
    <section className="engagement-section">
      <div className="engagement-header">
        <p className="engagement-subtitle">{engagementModels.subtitle}</p>
        <h2 className="engagement-title">{engagementModels.title}</h2>
        <p className="engagement-description">{engagementModels.description}</p>
      </div>

      <div className="engagement-grid">
        {engagementModels.models.map((model, index) => (
          <div key={index} className="engagement-card">
            <h3 className="model-title">{model.title}</h3>
            <p className="model-description">{model.description}</p>
            <ul className="model-points">
              {model.points.map((point, i) => (
                <li key={i} className="model-point">
                  <span className="point-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EngagementModels;
