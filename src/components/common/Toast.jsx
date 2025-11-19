import React, { useEffect } from 'react';
import styles from './Toast.module.css';

/**
 * A simple toast notification component.
 * @param {object} props
 * @param {string} props.message - The message to display.
 * @param {'success' | 'error'} props.type - The type of toast.
 * @param {Function} props.onClose - Callback to close the toast.
 */
const Toast = ({ message, type = 'success', onClose }) => {
  // Automatically close the toast after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    // Clear the timer if the component is unmounted
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`${styles.toast} ${styles[type]}`}>
      <span>{message}</span>
      <button onClick={onClose} className={styles.closeButton}>
        &times;
      </button>
    </div>
  );
};

export default Toast;