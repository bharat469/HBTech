import React from 'react';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import { ServiceHero, ServiceGrid } from '@/src/components/Services';
import ProcessSection from '@/src/components/Process';

import { ServicesCTA } from '@/src/components/CTA';
import '../globals.css';

export const metadata = {
  title: 'Services | H&B Tech',
  description: 'Comprehensive digital solutions for hybrid apps, websites, and search engine visibility.',
};

const ServicesPage = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content" style={{ marginTop: '100px' }}>
        <ServiceHero />
        <ServiceGrid />
        <ProcessSection />
        <ServicesCTA />
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
