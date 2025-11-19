import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getPostBySlug, getCommentsForPost } from '../../api/blogService'; // Import getComments
import Spinner from '../../components/common/Spinner';
import CommentList from '../../components/blog/CommentList';
import CommentForm from '../../components/blog/CommentForm';
import styles from './BlogPostPage.module.css'; // Use the new styles

const BlogPostPage = () => {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { slug } = useParams();

  // Fetch Post Data
  useEffect(() => {
    const fetchPostData = async () => {
      setLoading(true);
      try {
        const response = await getPostBySlug(slug);
        setPost(response.data);
        
        // Once we have the post, fetch its comments using the ID
        fetchComments(response.data.id);
      } catch (err) {
        setError('Post not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchPostData();
  }, [slug]);

  // Helper to fetch comments (passed to CommentForm too)
  const fetchComments = async (postId) => {
    try {
      const response = await getCommentsForPost(postId);
      setComments(response.data);
    } catch (err) {
      console.error("Failed to load comments", err);
    }
  };

  if (loading) return <Spinner fullPage={true} />;
  if (error) return <p style={{ textAlign: 'center', marginTop: '2rem', color: 'red' }}>{error}</p>;
  if (!post) return null;

  return (
    <div className={styles.pageContainer}>
      
      {/* --- NEW 2-COLUMN LAYOUT --- */}
      <div className={styles.contentGrid}>
        
        {/* Left Column: Image */}
        <div className={styles.imageWrapper}>
          <img 
            src={post.featuredImage || 'https://via.placeholder.com/600x400'} 
            alt={post.title} 
            className={styles.featuredImage} 
          />
        </div>

        {/* Right Column: Text Content */}
        <div className={styles.textWrapper}>
          <span className={styles.category}>{post.categoryName}</span>
          <h1 className={styles.title}>{post.title}</h1>
          
          <div className={styles.metaInfo}>
            By <strong>{post.authorName}</strong> • {new Date(post.publishedAt).toLocaleDateString()}
          </div>

          {/* Render the HTML content safely */}
          <div 
            className={styles.bodyContent}
            dangerouslySetInnerHTML={{ __html: post.content }} 
          />
        </div>
      </div>

      {/* --- COMMENT SECTION --- */}
      <div className={styles.commentSection}>
        <h2>Comments ({comments.length})</h2>
        
        {/* Pass the fetch function so the list updates after a new comment */}
        <CommentForm 
            postId={post.id} 
            onCommentSubmitted={() => fetchComments(post.id)} 
        />
        
        <CommentList comments={comments} />
      </div>
    </div>
  );
};

export default BlogPostPage;