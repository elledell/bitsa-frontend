import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createPost, getPostById, updatePost } from '../../api/blogService';
import { getAllCategories } from '../../api/categoryService';
import Spinner from '../../components/common/Spinner';
import Toast from '../../components/common/Toast';
import styles from './AdminForm.module.css'; // Reuse the form styles

// Define the fields based on CreatePostRequest.java
const initialFormState = {
  title: '',
  content: '', // This will now be plain text
  excerpt: '',
  categoryId: '', // Use empty string for <select>
  featuredImage: '',
  featuredImageAlt: 'https://i.imgur.com/m16tSp6.jpeg',
  metaTitle: '',
  metaDescription: '',
  metaKeywords: '',
  tags: '',
  isPublished: false,
  isFeatured: false,
  commentsEnabled: true
};

const PostEditor = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [isNewPost, setIsNewPost] = useState(true);
  
  const { postId } = useParams(); // Get 'postId' from the URL
  const navigate = useNavigate();

  // 1. Fetch data on component load
  useEffect(() => {
    // Fetch categories for the dropdown
    getAllCategories()
      .then(response => setCategories(response.data))
      .catch(err => setToast({ message: 'Failed to load categories', type: 'error' }));

    // If there's a postId in the URL, we're in "Edit" mode
    if (postId) {
      setIsNewPost(false);
      setLoading(true);
      getPostById(postId)
        .then(response => {
          // Load the existing post data into the form
          const post = response.data;
          setFormData({
            title: post.title,
            content: post.content, // content is just text
            excerpt: post.excerpt || '',
            categoryId: post.categoryId || '', // Fallback to empty string
            featuredImage: post.featuredImage || '',
            featuredImageAlt: post.featuredImageAlt || '',
            metaTitle: post.metaTitle || '',
            metaDescription: post.metaDescription || '',
            metaKeywords: post.metaKeywords || '',
            tags: post.tags ? post.tags.join(',') : '',
            isPublished: post.isPublished,
            isFeatured: post.isFeatured,
            commentsEnabled: post.commentsEnabled
          });
        })
        .catch(err => setToast({ message: 'Failed to load post', type: 'error' }))
        .finally(() => setLoading(false));
    }
  }, [postId]);

  // 2. Form input handler (now handles all fields)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // 3. Form submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check for required category
    if (!formData.categoryId) {
        setToast({ message: 'Please select a category.', type: 'error' });
        return;
    }
    
    setLoading(true);
    setToast(null);

    const postData = {
      ...formData,
      categoryId: parseInt(formData.categoryId) // Ensure categoryId is a number
    };

    try {
      if (isNewPost) {
        // Create new post
        await createPost(postData);
        setToast({ message: 'Post created successfully!', type: 'success' });
        navigate('/admin/blog'); // Go back to the list
      } else {
        // Update existing post
        await updatePost(postId, postData);
        setToast({ message: 'Post updated successfully!', type: 'success' });
        navigate('/admin/blog'); // Go back to the list
      }
    } catch (err) {
      setLoading(false);
      setToast({ message: `Error: ${err.response?.data?.message || err.message}`, type: 'error' });
    }
  };

  if (loading && !isNewPost) return <Spinner />;

  return (
    <div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      <h1>{isNewPost ? 'Create New Post' : 'Edit Post'}</h1>
      
      <form onSubmit={handleSubmit} className={styles.adminFormContainer}>
        <div className={styles.formGroup}>
          <label>Title *</label>
          {/* This is the corrected input tag */}
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label>Content *</label>
          <textarea
            name="content"
            rows="15"
            value={formData.content}
            onChange={handleChange}
            className={styles.plainTextarea}
            required
          />
        </div>
        
        <div className={styles.formGroup}>
          <label>Excerpt (Short Summary)</label>
          <textarea
            name="excerpt"
            rows="4"
            value={formData.excerpt}
            onChange={handleChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Category *</label>
          <select
            name="categoryId"
            value={formData.categoryId}
            onChange={handleChange}
            required
          >
            <option value="" disabled>Select a category</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label>Featured Image URL</label>
          <input
            type="text"
            name="featuredImage"
            value={formData.featuredImage}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>
        
        <div className={styles.formGroup}>
          <label>Tags (comma-separated)</label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="e.g., react, java, springboot"
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="isPublished"
              checked={formData.isPublished}
              onChange={handleChange}
            />
            Publish now
          </label>
        </div>
        
        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
            />
            Mark as featured
          </label>
        </div>
        
        <div className={styles.formGroup}>
          <label className={styles.checkboxLabel}>
            <input
              type="checkbox"
              name="commentsEnabled"
              checked={formData.commentsEnabled}
              onChange={handleChange}
            />
            Enable Comments
          </label>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : (isNewPost ? 'Create Post' : 'Update Post')}
        </button>
      </form>
    </div>
  );
};

export default PostEditor;