import React from 'react';
import { siteConfig } from '@/src/config/site';
import './POC.css';

const POCSection = () => {
  const { pocData } = siteConfig;

  return (
    <section className="poc-section">
      <div className="poc-container">
        <div className="poc-info">
          <h2 className="poc-title">{pocData.title}</h2>
          <p className="poc-description">{pocData.description}</p>
          <div className="poc-divider"></div>
          
          <h3 className="poc-subtitle">How We Help:</h3>
          <ul className="poc-list">
            {pocData.helpList.map((item, index) => (
              <li key={index} className="poc-item">
                <span className="poc-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="poc-delivery">
            <span className="delivery-label">Typical delivery time</span>
            <div className="delivery-time">{pocData.deliveryTime}</div>
          </div>
        </div>

        <div className="poc-calendar">
          <div className="calendar-mock">
            <div className="calendar-header">
              <span className="brand-name">H&B Tech</span>
              <h4 className="meeting-title">30 Minute Meeting</h4>
              <div className="meeting-meta">
                <span>🕒 30 min</span>
                <span>📹 Web conferencing details provided upon confirmation.</span>
              </div>
            </div>
            
            <div className="calendar-body">
              <div className="calendar-month">May 2026</div>
              <div className="calendar-grid">
                {/* Simplified calendar mock */}
                <div className="calendar-days-header">
                  <span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span>
                </div>
                <div className="calendar-days">
                  {Array.from({ length: 31 }).map((_, i) => (
                    <span key={i} className={`calendar-day ${i + 1 >= 18 && i + 1 <= 29 ? 'available' : ''}`}>
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="calendar-footer">
              <span className="timezone">India Standard Time (10:03pm)</span>
            </div>
          </div>
          <div className="calendar-powered">POWERED BY <span>Calendly</span></div>
        </div>
      </div>
    </section>
  );
};

export default POCSection;
