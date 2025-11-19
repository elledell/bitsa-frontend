import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { getDashboardStats } from '../../api/adminDashboardService'; // Import the new service
import Spinner from '../../components/common/Spinner';

const AdminDashboard = () => {
  const { user } = useAuth(); // Get the logged-in user from context
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch stats from your AdminDashboardController
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getDashboardStats(); // Calls /api/admin/dashboard/stats
        if (response.data.success) {
          setStats(response.data.data); // Based on your ApiResponse DTO
        } else {
          setError(response.data.message);
        }
      } catch (err) {
        console.error("Failed to fetch dashboard stats:", err);
        setError('Failed to fetch stats. Check the API.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []); // Runs once on load

  if (loading) {
    return <Spinner />;
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <h2>Welcome, {user ? user.name : 'Admin'}!</h2>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {stats ? (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {/* User Stats */}
          <div style={{ border: '1px solid black', padding: '1rem', minWidth: '200px' }}>
            <h3>Users</h3>
            <p>Total Users: {stats.totalUsers}</p>
            <p>Students: {stats.totalStudents}</p>
            <p>Admins: {stats.totalAdmins}</p>
          </div>
          
          {/* Blog Stats */}
          <div style={{ border: '1px solid black', padding: '1rem', minWidth: '200px' }}>
            <h3>Blog</h3>
            <p>Total Posts: {stats.totalPosts}</p>
            <p>Pending Comments: {stats.pendingComments}</p>
          </div>
          
          {/* Event Stats */}
          <div style={{ border: '1px solid black', padding: '1rem', minWidth: '200px' }}>
            <h3>Events</h3>
            <p>Upcoming Events: {stats.upcomingEvents}</p>
          </div>
          
          {/* Contact Stats */}
          <div style={{ border: '1px solid black', padding: '1rem', minWidth: '200px' }}>
            <h3>Messages</h3>
            <p>Unread: {stats.unreadMessages}</p>
            <p>Pending Reply: {stats.pendingMessages}</p>
          </div>
        </div>
      ) : (
        !error && <p>Loading statistics...</p>
      )}
    </div>
  );
};

export default AdminDashboard;