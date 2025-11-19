import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import styles from './ProfilePage.module.css';

const ProfilePage = () => {
  const { user } = useAuth(); // Get the logged-in user's data from context

  // If the user data is somehow not available (which shouldn't happen
  // due to ProtectedRoute), show a loading message.
  if (!user) {
    return (
      <div className={styles.profileContainer}>
        <p>Loading user data...</p>
      </div>
    );
  }

  return (
    <div className={styles.profileContainer}>
      <div className={styles.profileHeader}>
        <h1>My Profile</h1>
        <p>Welcome, {user.name}!</p>
      </div>

      <div className={styles.profileCard}>
        <h2>Your Details</h2>
        <div className={styles.detailGrid}>
          <div className={styles.detailItem}>
            <strong>Full Name:</strong>
            <span>{user.name}</span>
          </div>
          <div className={styles.detailItem}>
            <strong>Email:</strong>
            <span>{user.email}</span>
          </div>
          <div className={styles.detailItem}>
            <strong>Student ID:</strong>
            {/* Remember to update AuthContext to store studentId from login */}
            <span>{user.studentId || 'N/A'}</span>
          </div>
          <div className={styles.detailItem}>
            <strong>Role:</strong>
            <span className={styles.role}>{user.role}</span>
          </div>
        </div>
      </div>

      <div className={styles.profileCard}>
        <h2>My Activity</h2>
        <p>View the events you are registered for.</p>
        <Link to="/my-registrations" className={styles.actionButton}>
          View My Registrations
        </Link>
      </div>
    </div>
  );
};

export default ProfilePage;