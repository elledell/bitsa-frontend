import React from 'react';
import { Link } from 'react-router-dom';
import styles from './PostCard.module.css';

/**
 * A reusable card component to display a post summary.
 * @param {object} props
 * @param {object} props.post - The PostResponse DTO object from your API
 */
const PostCard = ({ post }) => {
  if (!post) return null;

  // Format date for display
  const postDate = new Date(post.publishedAt || post.createdAt).toLocaleDateString(
    'en-US',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
  );

  return (
    <article className={styles.postCard}>
      {post.featuredImage && (
        <Link to={`/blog/${post.slug}`} className={styles.cardImageLink}>
          <img
            src={post.featuredImage}
            alt={post.title}
            className={styles.cardImage}
          />
        </Link>
      )}
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <span className={styles.cardCategory}>{post.categoryName}</span>
          <span className={styles.cardDate}>{postDate}</span>
        </div>
        <h2 className={styles.cardTitle}>
          <Link to={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className={styles.cardExcerpt}>{post.excerpt}</p>
        <div className={styles.cardFooter}>
          <span className={styles.cardAuthor}>By {post.authorName}</span>
          <Link to={`/blog/${post.slug}`} className={styles.cardReadMore}>
            Read More &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PostCard;