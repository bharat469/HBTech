'use client';

import React from 'react';
import './Contact.css';
import Map from '@/src/components/Map';

// Inline SVGs for fast, dependency-free icons matching Lucide
const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);



const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z"/>
    <path d="M22 2 11 13"/>
  </svg>
);

const Contact = () => {
  return (
    <div className="contact-wrapper">
      <div className="contact-container">
        {/* Left Column: Form */}
        <div className="contact-left">
          <h2 className="contact-title">Send us a Message</h2>
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name *</label>
              <input type="text" id="name" className="form-input" placeholder="John Doe" required />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email *</label>
              <input type="email" id="email" className="form-input" placeholder="john@company.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="company" className="form-label">Company</label>
              <input type="text" id="company" className="form-input" placeholder="Company Name" />
            </div>

            <div className="form-group">
              <label htmlFor="service" className="form-label">Service Interested In</label>
              <select id="service" className="form-select">
                <option value="Select a service">Select a service</option>
                <option value="Web Development">Web Development</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Cloud Solutions">Cloud Solutions</option>
                <option value="Consulting">Consulting</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">Message *</label>
              <textarea id="message" className="form-textarea" placeholder="Tell us about your project..." required></textarea>
            </div>

            <button type="submit" className="submit-button">
              Send Message
              <SendIcon />
            </button>
          </form>
        </div>

        {/* Right Column: Info & Offices */}
        <div className="contact-right">
          <h2 className="contact-title">Contact Information</h2>
          <div className="contact-info-list">
            <div className="info-item">
              <div className="info-icon-wrapper">
                <MailIcon />
              </div>
              <div className="info-content">
                <span className="info-label">Email</span>
                <span className="info-value">hello@hbtech.io</span>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <PhoneIcon />
              </div>
              <div className="info-content">
                <span className="info-label">Phone</span>
                <span className="info-value">6283879395</span>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon-wrapper">
                <MapPinIcon />
              </div>
              <div className="info-content">
                <span className="info-label">India Headquarters</span>
                <span className="info-value">Coco County Greater Noida W Rd, Vaidpura, Greater Noida, Uttar Pradesh 203207</span>
              </div>
            </div>
          </div>

          <h2 className="contact-title" style={{ marginTop: '2rem' }}>Our Office</h2>
          <div className="offices-grid">
            <div className="office-card">
              <h3 className="office-name">India Headquarters</h3>
              <p className="office-address">Coco County Greater Noida W Rd, Vaidpura, Greater Noida, Uttar Pradesh 203207</p>
              <p className="office-phone">6283879395</p>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1100px', width: '100%', margin: '4rem auto 0 auto', padding: '0 2rem' }}>
        <Map />
      </div>
    </div>
  );
};

export default Contact;
