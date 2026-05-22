import React from 'react';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import Portfolio from '@/src/components/Portfolio/Portfolio';
import '../globals.css';

export const metadata = {
  title: 'Portfolio | React Native & Full Stack Developer',
  description: 'Senior developer portfolio showcasing mobile apps, real-time systems, and production-grade applications.',
};

export default function PortfolioPage() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content" style={{ marginTop: '70px' }}>
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}
