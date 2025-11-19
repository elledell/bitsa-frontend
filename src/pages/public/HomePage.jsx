import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';

// 1. Updated Asset Imports
import heroVideo from '../../assets/video.mp4';
import heroPic1 from '../../assets/hero2.webp';
import heroPic2 from '../../assets/hero1.webp';

// 2. Updated About Us Images
import softwareImg from '../../assets/AboutUs1.webp';
import bbitImg from '../../assets/AboutUs2.webp';
import networkingImg from '../../assets/AboutUs3.webp';

import TestimonialSlider from '../../components/common/TestimonialSlider';
import ContactSection from '../../components/common/ContactSection';

const HomePage = () => {
  const [showVideo, setShowVideo] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    const handleVideoEnd = () => {
      setShowVideo(false);
    };
    if (videoElement) {
      videoElement.addEventListener('ended', handleVideoEnd);
    }
    return () => {
      if (videoElement) {
        videoElement.removeEventListener('ended', handleVideoEnd);
      }
    };
  }, []);

  return (
    <div className={styles.homePage}>
      
      {/* --- Hero Section --- */}
      {/* This section will now be BEHIND the transparent navbar */}
      <header className={styles.hero}>
        
        <video
          ref={videoRef}
          className={`${styles.heroVideo} ${!showVideo ? styles.hidden : ''}`}
          src={heroVideo}
          autoPlay
          muted
          playsInline
        />
        
        <div className={`${styles.sliderContainer} ${showVideo ? styles.hidden : ''}`}>
          <div className={styles.sliderTrack}>
            {/* Using your new images */}
            <div className={styles.slide} style={{ backgroundImage: `url(${heroPic1})` }} />
            <div className={styles.slide} style={{ backgroundImage: `url(${heroPic2})` }} />
            <div className={styles.slide} style={{ backgroundImage: `url(${heroPic1})` }} />
          </div>
        </div>

        <div className={styles.heroOverlay} />

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            I-Tech for Impact
          </h1>
          <p className={styles.heroSubtitle}>
            Welcome to BITSA, the official hub for the Bachelor of Information Technology Students Association.
          </p>
          <div className={styles.heroActions}>
            <Link to="/events" className={styles.heroButtonPrimary}>
              Upcoming Events
            </Link>
            <Link to="/blog" className={styles.heroButtonSecondary}>
              Read Our Blog
            </Link>
          </div>
        </div>
      </header>

      {/* --- Feature Section --- */}
      <section className={styles.features}>
         <div className={styles.feature}>
          <h3>Community</h3>
          <p>Connect with peers, alumni, and faculty in the IT program.</p>
        </div>
        <div className={styles.feature}>
          <h3>Learning</h3>
          <p>Join workshops and hackathons to sharpen your technical skills.</p>
        </div>
        <div className={styles.feature}>
          <h3>Growth</h3>
          <p>Find resources, mentorship, and opportunities for your career.</p>
        </div>
      </section>

      {/* --- About Us Section (Updated Images) --- */}
      <section className={styles.aboutSection}>
        <div className={styles.aboutContainer}>
          <h2 className={styles.aboutTitle}>Our Community</h2>
          <p className={styles.aboutSubtitle}>
            BITSA is a diverse club, bringing together students from all areas of IT.
          </p>

          <div className={styles.cardContainer}>
            <div className={styles.courseCard}>
              <img src={softwareImg} alt="Software Engineering" />
              <div className={styles.cardContent}>
                <h3>Software Engineering</h3>
                <p>Students focused on building robust, scalable solutions.</p>
              </div>
            </div>

            <div className={styles.courseCard}>
              <img src={bbitImg} alt="Business in IT (BBIT)" />
              <div className={styles.cardContent}>
                <h3>Business in IT (BBIT)</h3>
                <p>The bridge between technology and business strategy.</p>
              </div>
            </div>

            <div className={styles.courseCard}>
              <img src={networkingImg} alt="Networking" />
              <div className={styles.cardContent}>
                <h3>Networking</h3>
                <p>Specialists who design and secure complex infrastructure.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <TestimonialSlider />
      <ContactSection />
      
    </div>
  );
};

export default HomePage;