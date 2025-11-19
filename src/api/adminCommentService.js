import apiClient from './apiClient';

// Get all comments waiting for approval
export const getPendingComments = () => {
  return apiClient.get('/api/admin/blog/comments/pending');
};

// Approve a specific comment
export const approveComment = (id) => {
  return apiClient.put(`/api/admin/blog/comments/${id}/approve`);
};

// Delete a comment
export const deleteComment = (id) => {
  return apiClient.delete(`/api/admin/blog/comments/${id}`);
};