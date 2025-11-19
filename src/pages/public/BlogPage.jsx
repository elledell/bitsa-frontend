import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllPublishedPosts } from '../../api/blogService';
import Spinner from '../../components/common/Spinner';

// You would create a Card component for a nicer layout
const BlogPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await getAllPublishedPosts();
        setPosts(response.data); // Data is the List<PostResponse>
      } catch (err) {
        setError('Failed to fetch posts.');
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) return <Spinner />;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h1>Blog</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
        {posts.length > 0 ? (
          posts.map((post) => (
            <div key={post.id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
              <h2>{post.title}</h2>
              <p>By {post.authorName}</p>
              <p>{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`}>Read More</Link>
            </div>
          ))
        ) : (
          <p>No posts found.</p>
        )}
      </div>
    </div>
  );
};

export default BlogPage;