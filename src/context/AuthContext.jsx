import React, { createContext, useContext, useState, useEffect } from 'react';
import apiClient from '../api/apiClient';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // We no longer need the 'token' state
  const [isLoading, setIsLoading] = useState(true);

  // Effect to load user data from localStorage on app start
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to load user from storage:", error);
      setUser(null);
      localStorage.removeItem('user');
    } finally {
      setIsLoading(false); 
    }
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const response = await apiClient.post('/api/auth/login', { email, password });
      
      // Get user data from response, ignore the null token
      const { token, ...userData } = response.data;

      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      
      // THIS IS THE FIX: We no longer save the token to localStorage
      // localStorage.setItem('token', token); <-- REMOVED

    } catch (error) {
      console.error("Login failed:", error);
      throw error; 
    }
  };

  // Logout function
  const logout = async () => { 
    try {
      // Call the backend logout endpoint to destroy the session
      await apiClient.post('/api/auth/logout');
    } catch (error) {
      console.error("Logout failed on backend:", error);
    } finally {
      // Always clear the frontend state
      setUser(null);
      localStorage.removeItem('user');
    }
  };

  const value = {
    user,
    isLoading,
    login,
    logout,
    isAdmin: user && user.role === 'ADMIN',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};