import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import styles from './FormPage.module.css'; // <-- 1. Import the form styles

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth(); // <-- Get login function from context
  const navigate = useNavigate();
  
  // This is to check if we were redirected from RegisterPage
  const location = useLocation();
  const successMessage = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      await login(email, password);
      
      // On success, navigate to the profile page (or admin dashboard)
      // AuthContext will now have the user data, so ProtectedRoute/AdminRoute will work
      navigate('/profile'); 
      
    } catch (err) {
      setError('Login failed. Please check your email and password.');
      console.error(err);
    }
  };

  return (
    // 2. Use the wrapper classes from the CSS module
    <div className={styles.formPageContainer}>
      <div className={styles.formWrapper}>
        <h1>Login</h1>
        <p>Welcome back to BITSA.</p>
        
        {/* Show success message if redirected from registration */}
        {successMessage && <div className={styles.successBox}>{successMessage}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email" // Added id for label
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password" // Added id for label
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {/* 3. Use the button style */}
          <button type="submit" className={styles.submitButton}>
            Login
          </button>
          
          {error && <p className={styles.error}>{error}</p>}
        </form>
        
        <p style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;