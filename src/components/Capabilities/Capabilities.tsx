import React from 'react';
import { siteConfig } from '@/src/config/site';
import './Capabilities.css';

const IconMap: { [key: string]: React.ComponentType<React.SVGProps<SVGSVGElement>> } = {
  smartphone: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  ),
  code: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M17.5 19l4.5-4.5L17.5 10M6.5 10L2 14.5l4.5 4.5M14.5 5.5l-5 13" />
    </svg>
  ),
  search: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  zap: (props) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
};

const CapabilityCard = ({ title, description, iconName }: { title: string, description: string, iconName: string }) => {
  const Icon = IconMap[iconName] || IconMap.code;
  return (
    <div className="capability-card">
      <div className="card-icon-bg">
         <Icon className="icon-large" />
      </div>
      <div className="icon-container">
        <Icon className="icon-small" />
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
};

const Capabilities = () => {
  const capabilities = siteConfig.capabilities;

  return (
    <section className="capabilities-section">
      <div className="capabilities-header">
        <h2 className="capabilities-title">Core Capabilities</h2>
        <p className="capabilities-subtitle">Expertise that powers digital transformation</p>
      </div>
      <div className="capabilities-grid">
        {capabilities.map((cap, i) => (
          <CapabilityCard 
            key={i} 
            title={cap.title} 
            description={cap.description} 
            iconName={cap.icon} 
          />
        ))}
      </div>
    </section>
  );
};

export default Capabilities;
