import apiClient from './apiClient';

/**
 * Gets all users (students and admins)
 * Corresponds to: @GetMapping in AdminUserController
 */
export const getAllUsers = () => {
  return apiClient.get('/api/admin/users');
};

/**
 * Gets only student users
 * Corresponds to: @GetMapping("/students") in AdminUserController
 */
export const getAllStudents = () => {
  return apiClient.get('/api/admin/users/students');
};

/**
 * Gets only admin users
 * Corresponds to: @GetMapping("/admins") in AdminUserController
 */
export const getAllAdmins = () => {
  return apiClient.get('/api/admin/users/admins');
};

/**
 * Deactivates a user account
 * Corresponds to: @PutMapping("/{id}/deactivate") in AdminUserController
 */
export const deactivateUser = (id) => {
  return apiClient.put(`/api/admin/users/${id}/deactivate`);
};

/**
 * Activates a user account
 * Corresponds to: @PutMapping("/{id}/activate") in AdminUserController
 */
export const activateUser = (id) => {
  return apiClient.put(`/api/admin/users/${id}/activate`);
};

/**
 * Deletes a user permanently
 * Corresponds to: @DeleteMapping("/{id}") in AdminUserController
 */
export const deleteUser = (id) => {
  return apiClient.delete(`/api/admin/users/${id}`);
};