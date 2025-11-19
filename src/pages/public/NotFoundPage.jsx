import React from 'react';
import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

const NotFoundPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.errorCode}>404</h1>
      <p className={styles.message}>Oops! Page Not Found.</p>
      <p className={styles.subMessage}>
        The page you are looking for might have been removed, had its name changed,
        or is temporarily unavailable.
      </p>
      <Link to="/" className={styles.homeButton}>
        Go to Homepage
      </Link>
    </div>
  );
};

export default NotFoundPage;