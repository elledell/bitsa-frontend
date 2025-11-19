import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* --- Top Section: Links & Info --- */}
        <div className={styles.topSection}>
          
          {/* Column 1: Brand Name (Text Only) */}
          <div className={styles.column}>
            <div className={styles.logoContainer}>
              <h2 className={styles.logoText}>BITSA</h2>
            </div>
            <p className={styles.tagline}>
              Bachelor of Information Technology Students Association. 
            I-Tech For Impact.
            </p>
          </div>

          {/* Column 2: Contacts */}
          <div className={styles.column}>
            <h3>Contacts</h3>
            <ul className={styles.linkList}>
              <li>
                <span className={styles.icon}>📞</span> 
                <span>+254 700 123 456 (President)</span>
              </li>
              <li>
                <span className={styles.icon}>📞</span> 
                <span>+254 700 987 654 (VP)</span>
              </li>
              <li>
                <span className={styles.icon}>✉️</span> 
                <span>info@bitsaclub.co.ke</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Activities */}
          <div className={styles.column}>
            <h3>Our Activities</h3>
            <ul className={styles.linkList}>
              <li><Link to="/events">Hackathons</Link></li>
              <li><Link to="/events">Tech Bootcamps</Link></li>
              <li><Link to="/blog">Tech Talks</Link></li>
              <li><Link to="/gallery">Mentorship</Link></li>
            </ul>
          </div>

          {/* Column 4: Resources */}
          <div className={styles.column}>
            <h3>Resources</h3>
            <ul className={styles.linkList}>
              <li><Link to="/blog">Student Blog</Link></li>
              <li><Link to="/gallery">Photo Gallery</Link></li>
              <li><Link to="/contact">Constitution</Link></li>
              <li><Link to="/login">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Column 5: Legal */}
          <div className={styles.column}>
            <h3>Legal</h3>
            <ul className={styles.linkList}>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <hr className={styles.divider} />

        {/* --- Bottom Section --- */}
        <div className={styles.bottomSection}>
          
          {/* Newsletter */}
          <div className={styles.newsletter}>
            <h3>Subscribe to our newsletter</h3>
            <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
            <form className={styles.subscribeForm} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>

          {/* Copyright & Socials */}
          <div className={styles.footerBottomRow}>
            <p>&copy; {new Date().getFullYear()} BITSA Club. All rights reserved.</p>
            
            <div className={styles.socialLinks}>
              <a href="#" title="Facebook" style={{ color: '#1877F2' }}>F</a>
              <a href="#" title="Instagram" style={{ color: '#E4405F' }}>I</a>
              <a href="#" title="Twitter/X" style={{ color: '#1DA1F2' }}>T</a>
              <a href="#" title="WhatsApp" style={{ color: '#25D366' }}>W</a>
              <a href="#" title="LinkedIn" style={{ color: '#0A66C2' }}>L</a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;