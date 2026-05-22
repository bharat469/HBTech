'use client';

import React from 'react';
import Image from 'next/image';
import { siteConfig } from '@/src/config/site';
import './About.css';

// Simple Icon helper
const getIcon = (name: string) => {
  switch (name) {
    case 'zap':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    case 'users':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'target':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case 'award':
      return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="7" />
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
      );
    default:
      return null;
  }
};

const SocialIcons = ({ socials }: { socials?: any }) => {
  if (!socials) return null;
  
  return (
    <div className="leader-socials">
      {socials.linkedin && (
        <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
      )}
      {socials.twitter && (
        <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="social-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
        </a>
      )}
      {socials.github && (
        <a href={socials.github} target="_blank" rel="noopener noreferrer" className="social-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
        </a>
      )}
    </div>
  );
};

const About = () => {
  const { hero, story, values, journey, leadership } = siteConfig.about;

  return (
    <div className="about-wrapper">
      
      {/* HERO SECTION */}
      <section className="about-hero">
        <h1 className="about-hero-title">
          {hero.title} <span className="about-hero-gradient">{hero.titleGradient}</span>
        </h1>
        <p className="about-hero-subtitle">{hero.subtitle}</p>
      </section>

      {/* OUR STORY SECTION */}
      <section className="about-section our-story-section">
        <div className="our-story-content">
          <h2 className="our-story-title">{story.title}</h2>
          <div className="our-story-text">
            {story.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      {/* OUR VALUES SECTION */}
      <section className="about-section">
        <h2 className="section-title">{values.title}</h2>
        <p className="section-subtitle">{values.subtitle}</p>
        <div className="values-grid">
          {values.items.map((item, idx) => (
            <div className="value-card" key={idx}>
              <div className="value-icon-wrapper">
                {getIcon(item.icon)}
              </div>
              <h3 className="value-title">{item.title}</h3>
              <p className="value-desc">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* OUR JOURNEY SECTION */}
      <section className="about-section journey-section">
        <h2 className="section-title">{journey.title}</h2>
        <p className="section-subtitle">{journey.subtitle}</p>
        <div className="timeline">
          {journey.milestones.map((milestone, idx) => (
            <div className="timeline-item" key={idx}>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3 className="timeline-year">{milestone.year}</h3>
                <p className="timeline-desc">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LEADERSHIP TEAM SECTION */}
      <section className="about-section">
        <h2 className="section-title">{leadership.title}</h2>
        <p className="section-subtitle">{leadership.subtitle}</p>
        <div className="leadership-grid">
          {leadership.members.map((member, idx) => (
            <div className="leader-card" key={idx}>
              <div className="leader-img-wrapper">
                <Image 
                  src={member.image} 
                  alt={member.name}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'top center' }}
                />
              </div>
              <div className="leader-info">
                <h3 className="leader-name">{member.name}</h3>
                <p className="leader-role">{member.role}</p>
                <p className="leader-desc">{member.description}</p>
                <SocialIcons socials={(member as any).socials} />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
