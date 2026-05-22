import React from 'react';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import Contact from '@/src/components/Contact';
import '../globals.css';

export const metadata = {
  title: 'Contact Us | H&B Tech',
  description: 'Get in touch with H&B Tech to discuss your next project, our services, or any other inquiries.',
};

export default function ContactPage() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content" style={{ marginTop: '100px' }}>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
