import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
// Import the named exports correctly
import { getAllPostsAdmin, deletePost } from '../../api/blogService';
import Spinner from '../../components/common/Spinner';
import Toast from '../../components/common/Toast';

const AdminBlog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      // This calls /api/admin/blog/all-posts
      // It requires withCredentials: true in apiClient.js
      const response = await getAllPostsAdmin(); 
      setPosts(response.data); 
    } catch (err) {
      console.error("API Error:", err);
      // If it's a 403, it means the cookie is missing or invalid
      if (err.response && err.response.status === 403) {
        setError('Access Denied. Please log out and log in again.');
      } else {
        setError('Failed to fetch posts.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (postId) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        await deletePost(postId);
        setToast({ message: 'Post deleted successfully!', type: 'success' });
        fetchPosts(); 
      } catch (err) {
        setToast({ message: 'Failed to delete post.', type: 'error' });
      }
    }
  };

  const handleEdit = (postId) => {
    navigate(`/admin/blog/edit/${postId}`);
  };

  if (loading) return <Spinner />;

  if (error) {
    return (
        <div style={{ padding: '2rem', color: 'red' }}>
            <h3>Error</h3>
            <p>{error}</p>
            <Link to="/login" style={{ textDecoration: 'underline' }}>Go to Login</Link>
        </div>
    );
  }

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Manage Blog Posts</h1>
        <Link 
            to="/admin/blog/new" 
            style={{ 
                background: '#2563EB', 
                color: 'white', 
                padding: '0.75rem 1.5rem', 
                borderRadius: '4px', 
                textDecoration: 'none', 
                fontWeight: '500'
            }}
        >
          + Create New Post
        </Link>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
            <th style={{ padding: '1rem' }}>Title</th>
            <th style={{ padding: '1rem' }}>Author</th>
            <th style={{ padding: '1rem' }}>Category</th>
            <th style={{ padding: '1rem' }}>Status</th>
            <th style={{ padding: '1rem' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.length > 0 ? (
            posts.map((post) => (
              <tr key={post.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '1rem' }}>{post.title}</td>
                <td style={{ padding: '1rem' }}>{post.authorName}</td>
                <td style={{ padding: '1rem' }}>{post.categoryName}</td>
                <td style={{ padding: '1rem' }}>
                  {post.isPublished ? 
                    <span style={{ color: 'green', fontWeight: 'bold' }}>Published</span> : 
                    <span style={{ color: 'gray' }}>Draft</span>
                  }
                </td>
                <td style={{ padding: '1rem' }}>
                  <button onClick={() => handleEdit(post.id)} style={{ marginRight: '0.5rem' }}>Edit</button>
                  <button onClick={() => handleDelete(post.id)} style={{ color: 'red' }}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ padding: '2rem', textAlign: 'center' }}>
                No posts found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminBlog;