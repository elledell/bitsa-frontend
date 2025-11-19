import apiClient from './apiClient';

// === PUBLIC-FACING FUNCTIONS ===
// (Used by BlogPage.jsx, BlogPostPage.jsx)

/**
 * Gets all published posts
 * Corresponds to: @GetMapping("/api/blog/posts")
 */
export const getAllPublishedPosts = () => {
  return apiClient.get('/api/blog/posts');
};

/**
 * Gets a single post by its slug
 * Corresponds to: @GetMapping("/api/blog/posts/{slug}")
 */
export const getPostBySlug = (slug) => {
  return apiClient.get(`/api/blog/posts/${slug}`);
};

/**
 * Gets all approved comments for a specific post
 * Corresponds to: @GetMapping("/api/blog/posts/{postId}/comments")
 */
export const getCommentsForPost = (postId) => {
  return apiClient.get(`/api/blog/posts/${postId}/comments`);
};

/**
 * Submits a new comment for admin approval
 * Corresponds to: @PostMapping("/api/blog/posts/{postId}/comments")
 */
export const addComment = (postId, commentData) => {
  // commentData should be: { commentText: "My comment" }
  return apiClient.post(`/api/blog/posts/${postId}/comments`, commentData);
};


// === ADMIN-ONLY FUNCTIONS ===
// (Used by AdminBlog.jsx, PostEditor.jsx)

/**
 * Gets ALL posts (published or drafts)
 * NOTE: You must create this endpoint in your AdminBlogController
 */
export const getAllPostsAdmin = () => {
  // This endpoint should be secured and return all posts
  // For now, we create a placeholder:
  return apiClient.get('/api/admin/blog/all-posts'); 
};

/**
 * Gets a single post by its ID (for editing)
 * NOTE: You must create this endpoint in your AdminBlogController
 */
export const getPostById = (id) => {
  return apiClient.get(`/api/admin/blog/posts/${id}`);
};

/**
 * Creates a new post
 * Corresponds to: @PostMapping("/api/admin/blog/posts")
 */
export const createPost = (postData) => {
  return apiClient.post('/api/admin/blog/posts', postData);
};

/**
 * Updates an existing post by ID
 * Corresponds to: @PutMapping("/api/admin/blog/posts/{id}")
 */
export const updatePost = (id, postData) => {
  return apiClient.put(`/api/admin/blog/posts/${id}`, postData);
};

/**
 * Deletes a post by ID
 * Corresponds to: @DeleteMapping("/api/admin/blog/posts/{id}")
 */
export const deletePost = (id) => {
  return apiClient.delete(`/api/admin/blog/posts/${id}`);
};

/**
 * Toggles the publish status of a post
 * Corresponds to: @PutMapping("/api/admin/blog/posts/{id}/toggle-publish")
 */
export const togglePublish = (id) => {
  return apiClient.put(`/api/admin/blog/posts/${id}/toggle-publish`);
};