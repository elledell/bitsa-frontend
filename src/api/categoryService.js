import apiClient from './apiClient';

/**
 * Gets all categories
 * (We assume the endpoint is /api/categories)
 */
export const getAllCategories = () => {
  // You might need to create this endpoint in your backend
  return apiClient.get('/api/categories');
};