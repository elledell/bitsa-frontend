import apiClient from './apiClient';

/**
 * Gets the main dashboard statistics
 * Corresponds to: @GetMapping("/stats") in AdminDashboardController
 */
export const getDashboardStats = () => {
  return apiClient.get('/api/admin/dashboard/stats');
};

/**
 * Gets recent activity
 * Corresponds to: @GetMapping("/recent-activity") in AdminDashboardController
 */
export const getRecentActivity = () => {
  return apiClient.get('/api/admin/dashboard/recent-activity');
};