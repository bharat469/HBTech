import React from 'react';
import { siteConfig } from '@/src/config/site';
import './Process.css';

const ProcessSection = () => {
  const { process } = siteConfig;

  return (
    <section className="process-section">
      <div className="process-header">
        <h2 className="process-title">{process.title}</h2>
        <p className="process-subtitle">{process.subtitle}</p>
      </div>

      <div className="process-steps">
        {process.steps.map((step, index) => (
          <React.Fragment key={index}>
            <div className="process-step">
              <span className="step-number">{step.number}</span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
            {index < process.steps.length - 1 && (
              <div className="process-arrow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default ProcessSection;
