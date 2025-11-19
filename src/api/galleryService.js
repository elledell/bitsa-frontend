import apiClient from './apiClient';

// ==============================
// 🌍 PUBLIC FUNCTIONS
// ==============================

// Get all published gallery images
export const getAllPublishedImages = () => {
  return apiClient.get('/api/gallery');
};

// Get images by category
export const getImagesByCategory = (category) => {
  return apiClient.get(`/api/gallery/category/${category}`);
};

// ==============================
// 🔒 ADMIN FUNCTIONS
// ==============================

// Upload a new image metadata
export const uploadImageMetadata = (galleryData) => {
  return apiClient.post('/api/admin/gallery', galleryData);
};

// Delete an image
export const deleteImage = (id) => {
  return apiClient.delete(`/api/admin/gallery/${id}`);
};

// Toggle publish status
export const toggleImagePublish = (id) => {
  return apiClient.put(`/api/admin/gallery/${id}/toggle-publish`);
};