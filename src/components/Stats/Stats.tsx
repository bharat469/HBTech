import React from 'react';
import { siteConfig } from '@/src/config/site';
import './Stats.css';

const Stats = () => {
  const stats = siteConfig.stats;

  return (
    <section className="stats-section">
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-item">
            <span className="stat-value">
              {stat.value}
            </span>
            <span className="stat-label">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
