import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Spinner from '../components/common/Spinner';

const ProtectedRoute = () => {
  const { user, isLoading } = useAuth(); // Use your AuthContext

  if (isLoading) {
    return <Spinner fullPage={true} />; // Show loading spinner while checking auth
  }

  // If a user is logged in (student or admin), render the page
  if (user) {
    return <Outlet />;
  }

  // Otherwise, redirect to the login page
  return <Navigate to="/login" replace />;
};

export default ProtectedRoute;