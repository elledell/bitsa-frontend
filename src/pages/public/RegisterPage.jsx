import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../../api/authService'; // We'll create this
import styles from './FormPage.module.css'; // Reusing the same form style

const RegisterPage = () => {
  // Matches the RegisterRequest DTO
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    password: '',
    studentId: '',
    course: '',
    year: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormState(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) || '' : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    // Basic frontend validation
    if (formState.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      setSubmitting(false);
      return;
    }

    try {
      const response = await registerUser(formState);
      // On success, redirect to login page with a success message
      navigate('/login', { state: { message: 'Registration successful! Please login.' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.formPageContainer}>
      <div className={styles.formWrapper}>
        <h1>Create Account</h1>
        <p>Join the BITSA community today.</p>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="studentId">Student ID *</label>
            <input
              type="text"
              id="studentId"
              name="studentId"
              value={formState.studentId}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password">Password * (Min 6 characters)</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formState.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="course">Course</label>
            <input
              type="text"
              id="course"
              name="course"
              value={formState.course}
              onChange={handleChange}
              placeholder="e.g., Information Technology"
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="year">Year *</label>
            <input
              type="number"
              id="year"
              name="year"
              value={formState.year}
              onChange={handleChange}
              min="1"
              max="5"
              required
            />
          </div>
          
          <button type="submit" className={styles.submitButton} disabled={submitting}>
            {submitting ? 'Creating Account...' : 'Register'}
          </button>
          
          {error && <p className={styles.error}>{error}</p>}
        
        </form>
        <p style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;