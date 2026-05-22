'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './Portfolio.module.css';
import { portfolioData } from '@/src/data/portfolioData';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const Portfolio = () => {
  return (
    <div className={styles.portfolioContainer}>
      
      {/* HERO SECTION */}
      <section className={styles.hero}>
        <div className={styles.heroBackground}></div>
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={staggerContainer}
          style={{ position: 'relative', zIndex: 10 }}
        >
          <motion.div variants={fadeIn} className={styles.availabilityBadge}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#34d399', display: 'inline-block' }}></span>
            {portfolioData.hero.availability}
          </motion.div>
          <motion.h1 variants={fadeIn} className={styles.heroTitle}>
            {portfolioData.hero.title}
          </motion.h1>
          <motion.p variants={fadeIn} className={styles.heroSubtitle}>
            {portfolioData.hero.subtitle}
          </motion.p>
          <motion.div variants={fadeIn} className={styles.heroActions}>
            <a href="#projects" className={styles.btnPrimary}>View Projects</a>
            <a href="#contact" className={styles.btnSecondary}>Hire Me</a>
          </motion.div>
        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className={styles.section}>
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>About Me</h2>
            <p className={styles.heroSubtitle} style={{ marginBottom: 0 }}>
              {portfolioData.about.description}
            </p>
          </div>

          <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            className={styles.statsGrid}
          >
            {portfolioData.about.stats.map((stat, idx) => (
              <motion.div key={idx} variants={fadeIn} className={styles.statCard}>
                <div className={styles.statValue}>{stat.value}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* TECH STACK */}
      <section id="skills" className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Technical Arsenal</h2>
          <p className={styles.heroSubtitle}>Technologies I use to build scalable applications</p>
        </div>
        
        <motion.div 
          className={styles.techGrid}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {portfolioData.techStack.map((tech, idx) => (
            <motion.div key={idx} variants={fadeIn} className={styles.techBadge}>
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="projects" className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <p className={styles.heroSubtitle}>A selection of my best work</p>
        </div>

        <div className={styles.projectsGrid}>
          {portfolioData.projects.map((project, idx) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className={styles.projectCard}
            >
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.description}</p>
              
              <div className={styles.projectTech}>
                {project.tech.map((t, i) => (
                  <span key={i} className={styles.projectTechBadge}>{t}</span>
                ))}
              </div>
              
              <div className={styles.projectLinks}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.projectLink}>
                    <GithubIcon size={16} /> GitHub
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Portfolio;
