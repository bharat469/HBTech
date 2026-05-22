import React from 'react';
import { siteConfig } from '@/src/config/site';
import './Industries.css';

const IndustryIcon = ({ icon }: { icon: string }) => {
  const iconMap: Record<string, string> = {
    energy: '🛢️',
    sustainability: '🌍',
    environment: '🌱',
    'real-estate': '🏢',
    'supply-chain': '📦',
    governance: '🏛️',
    gaming: '🎮',
    ecommerce: '🛒',
    fintech: '💰',
    healthcare: '🏥',
    logistic: '🚚',
  };

  return (
    <div className="industry-icon-box">
      <span className="industry-emoji">{iconMap[icon] || '🚀'}</span>
    </div>
  );
};

const Industries = () => {
  const { industries } = siteConfig;

  return (
    <section className="industries-section">
      <div className="industries-header">
        <h2 className="industries-title">
          {industries.title} <span className="gradient-text">{industries.titleGradient}</span>
        </h2>
      </div>

      <div className="industries-grid">
        {industries.list.map((item, index) => (
          <div key={index} className="industry-item">
            <IndustryIcon icon={item.icon} />
            <span className="industry-name">{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Industries;
