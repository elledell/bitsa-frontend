import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom'; // 1. Import useLocation
import { useAuth } from '../../hooks/useAuth';
import styles from './Navbar.module.css';
import logo from '../../assets/logo1.jpg'; 

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // 2. Get current route
  
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Check if we are on the Home Page
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    // 3. LOGIC CHANGE:
    // If it is NOT home (!isHome), always use 'scrolled' style (Dark background).
    // If it IS home, only use 'scrolled' style if user has scrolled down.
    <nav className={`${styles.navbar} ${(!isHome || scrolled) ? styles.scrolled : ''}`}>
      <div className={styles.navContainer}>
        <NavLink to="/" className={styles.navLogo} onClick={closeMenu}>
          <img src={logo} alt="BITSA Logo" className={styles.logoImage} />
        </NavLink>

        <button className={styles.hamburger} onClick={toggleMenu}>
          {isOpen ? '✕' : '☰'}
        </button>

        <div className={`${styles.navContent} ${isOpen ? styles.active : ''}`}>
          <ul className={styles.navMenu}>
            <li className={styles.navItem}>
              <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink to="/blog" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} onClick={closeMenu}>
                Blog
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink to="/events" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} onClick={closeMenu}>
                Events
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink to="/gallery" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} onClick={closeMenu}>
                Gallery
              </NavLink>
            </li>
            <li className={styles.navItem}>
              <NavLink to="/contact" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} onClick={closeMenu}>
                Contact
              </NavLink>
            </li>
          </ul>

          <div className={styles.navAuth}>
            {isAdmin && (
              <NavLink to="/admin/dashboard" className={styles.adminLink} onClick={closeMenu}>
                Admin Panel
              </NavLink>
            )}
            
            <button className={styles.cartIcon} onClick={closeMenu}>
              🛒
            </button> 

            {user ? (
              <>
                <NavLink to="/profile" className={styles.profileLink} onClick={closeMenu}>
                  Hi, {user.name.split(' ')[0]}
                </NavLink>
                <button onClick={handleLogout} className={`${styles.navButton} ${styles.logoutButton}`}>
                  Logout
                </button>
              </>
            ) : (
              <NavLink to="/login" className={styles.navButton} onClick={closeMenu}>
                <span>Login</span> 
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;