import React from 'react';
import { siteConfig } from '@/src/config/site';
import ServiceCard from './ServiceCard';
import './Services.css';

const ServiceGrid = () => {
  return (
    <section className="services-grid-section">
      <div className="services-grid">
        {siteConfig.services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            icon={service.icon}
            features={service.features}
          />
        ))}
      </div>
    </section>
  );
};

export default ServiceGrid;
