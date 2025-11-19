import React from 'react';
import styles from './CommentForm.module.css'; // Make sure this matches your CSS file name

const CommentList = ({ comments }) => {
  if (!comments || comments.length === 0) {
    return (
      <div className={styles.commentList}>
        <p>Be the first to comment!</p>
      </div>
    );
  }

  return (
    <div className={styles.commentList}>
      {comments.map((comment) => (
        <div key={comment.id} className={styles.comment}>
          <div className={styles.commentHeader}>
            {/* FIX: Access the nested 'user' object */}
            <span className={styles.commentAuthor}>
              {comment.user ? comment.user.name : 'Unknown User'}
            </span>
            
            <span className={styles.commentDate}>
              {new Date(comment.createdAt).toLocaleString()}
            </span>
          </div>
          <p className={styles.commentText}>{comment.commentText}</p>
        </div>
      ))}
    </div>
  );
};

export default CommentList;