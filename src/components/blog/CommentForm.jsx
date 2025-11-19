import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // <--- Fixed line
import { useAuth } from '../../hooks/useAuth';
import { addComment } from '../../api/blogService';
import styles from './CommentForm.module.css';

const CommentForm = ({ postId, onCommentSubmitted }) => {
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const { user } = useAuth(); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!commentText.trim()) {
      setError('Comment cannot be empty.');
      return;
    }
    if (!postId) {
      setError('Error: No post selected.');
      return;
    }

    setSubmitting(true);
    setError(null);
    setSuccess(false);

    try {
      await addComment(postId, { commentText });
      
      setCommentText(''); 
      setSuccess(true);
      
      // Hide success message after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
      
      // Notify parent to refresh comments if needed
      if (onCommentSubmitted) {
        onCommentSubmitted();
      }

    } catch (err) {
      console.error("Comment error:", err);
      setError(err.response?.data?.message || 'Failed to submit comment. Are you logged in?');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return (
      <div className={styles.loginPrompt}>
        <p>Please <Link to="/login" state={{ from: window.location.pathname }}>login</Link> to leave a comment.</p>
      </div>
    );
  }

  return (
    <div className={styles.commentForm}>
      <h3>Leave a Reply</h3>
      <form onSubmit={handleSubmit}>
        <textarea
          className={styles.textarea}
          rows="4"
          placeholder="Share your thoughts..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          disabled={submitting}
        />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={submitting}
            >
              {submitting ? 'Posting...' : 'Post Comment'}
            </button>
        </div>

        {success && (
            <p style={{ color: 'green', marginTop: '1rem', fontWeight: '500' }}>
                Success! Your comment has been submitted.
            </p>
        )}

        {error && <p className={styles.error}>{error}</p>}
      </form>
    </div>
  );
};

export default CommentForm;