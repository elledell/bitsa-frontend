import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Spinner from '../components/common/Spinner'; // Optional loading spinner

const AdminRoute = () => {
  const { user, isAdmin, isLoading } = useAuth(); // Assuming context has isLoading state

  if (isLoading) {
    return <Spinner />; // Show loading spinner while checking auth
  }

  // If user is authenticated and is an ADMIN, render the nested route (Outlet)
  if (user && isAdmin) {
    return <Outlet />;
  }

  // Otherwise, redirect to login page
  return <Navigate to="/login" replace />;
};

export default AdminRoute;