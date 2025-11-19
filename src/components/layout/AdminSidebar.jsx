import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import styles from './AdminSidebar.module.css';

const AdminSidebar = () => {
  const { logout } = useAuth();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarHeader}>
        <h3>Admin Panel</h3>
      </div>
      <nav className={styles.sidebarNav}>
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Dashboard
        </NavLink>
        
        <NavLink
          to="/admin/blog"
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Manage Posts
        </NavLink>

        <NavLink 
          to="/admin/comments" 
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Manage Comments
        </NavLink>
        
        <NavLink
          to="/admin/events"
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Manage Events
        </NavLink>
        
        <NavLink
          to="/admin/gallery"
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Manage Gallery
        </NavLink>
        
        <NavLink
          to="/admin/users"
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Manage Users
        </NavLink>
        
        <NavLink
          to="/admin/contacts"
          className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}
        >
          Contact Messages
        </NavLink>
      </nav>
      
      <div className={styles.sidebarFooter}>
        <NavLink to="/" className={styles.navLink}>
          Back to Main Site
        </NavLink>
        <button onClick={logout} className={styles.logoutButton}>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;