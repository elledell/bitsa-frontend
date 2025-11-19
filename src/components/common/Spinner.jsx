import React from 'react';
import styles from './Spinner.module.css'; // Import the CSS module

/**
 * A simple loading spinner component.
 *
 * @param {object} props
 * @param {boolean} [props.fullPage] - If true, centers the spinner on the full page.
 */
const Spinner = ({ fullPage = false }) => {
  // If fullPage is true, wrap the spinner in a centering container
  if (fullPage) {
    return (
      <div className={styles.spinnerWrapper}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  // Otherwise, just return the spinner element
  return (
    <div className={styles.spinner}></div>
  );
};

export default Spinner;