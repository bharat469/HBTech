import React from 'react';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import About from '@/src/components/About';
import '../globals.css';

export const metadata = {
  title: 'About Us | H&B Tech',
  description: 'Learn about H&B Tech, our story, values, journey, and the leadership team driving our digital solutions.',
};

export default function AboutPage() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content" style={{ marginTop: '70px' }}>
        <About />
      </main>
      <Footer />
    </div>
  );
}
