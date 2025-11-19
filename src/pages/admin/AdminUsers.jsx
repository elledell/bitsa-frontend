import React, { useState, useEffect } from 'react';
import {
  getAllUsers,
  deactivateUser,
  activateUser,
  deleteUser
} from '../../api/adminUserService';
import Spinner from '../../components/common/Spinner';

// 1. Ensure this name is PLURAL (AdminUsers)
const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); 

  useEffect(() => {
    fetchUsers();
  }, [filter]);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAllUsers(); 
      setUsers(response.data); 
    } catch (err) {
      setError('Failed to fetch users. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeactivate = async (userId) => {
    try {
      await deactivateUser(userId);
      fetchUsers(); 
    } catch (err) {
      alert('Failed to deactivate user.');
    }
  };

  const handleActivate = async (userId) => {
    try {
      await activateUser(userId);
      fetchUsers(); 
    } catch (err) {
      alert('Failed to activate user.');
    }
  };
  
  const handleDelete = async (userId) => {
    if (window.confirm('Are you sure you want to PERMANENTLY delete this user?')) {
      try {
        await deleteUser(userId);
        fetchUsers(); 
      } catch (err) {
        alert('Failed to delete user.');
      }
    }
  };

  if (loading) return <Spinner />;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>Manage Users</h1>
      <button onClick={fetchUsers} style={{ marginBottom: '1rem', padding: '0.5rem 1rem' }}>Refresh Users</button>

      <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
        <thead>
          <tr style={{ background: '#f9fafb', textAlign: 'left' }}>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Name</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Email</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Student ID</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Role</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Status</th>
            <th style={{ padding: '1rem', borderBottom: '1px solid #eee' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '1rem' }}>{user.name}</td>
                <td style={{ padding: '1rem' }}>{user.email}</td>
                <td style={{ padding: '1rem' }}>{user.studentId}</td>
                <td style={{ padding: '1rem' }}>{user.role.name}</td>
                <td style={{ padding: '1rem' }}>
                  {user.isActive ? 
                    <span style={{ color: 'green', fontWeight: 'bold' }}>Active</span> : 
                    <span style={{ color: 'gray' }}>Inactive</span>
                  }
                </td>
                <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                  {user.isActive ? (
                    <button onClick={() => handleDeactivate(user.id)} style={{ background: '#F59E0B', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                      Deactivate
                    </button>
                  ) : (
                    <button onClick={() => handleActivate(user.id)} style={{ background: '#10B981', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}> 
                      Activate
                    </button>
                  )}
                  {user.role.name !== 'ADMIN' && (
                    <button onClick={() => handleDelete(user.id)} style={{ background: '#EF4444', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}>
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ padding: '2rem', textAlign: 'center' }}>No users found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// 2. Ensure this matches the function name above
export default AdminUsers;