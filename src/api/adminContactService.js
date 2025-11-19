import apiClient from './apiClient';

/**
 * Gets all contact messages (non-spam)
 * Corresponds to: @GetMapping in AdminContactController
 */
export const getAllMessages = () => {
  return apiClient.get('/api/admin/contact');
};

/**
 * Gets only unread messages
 * Corresponds to: @GetMapping("/unread") in AdminContactController
 */
export const getUnreadMessages = () => {
  return apiClient.get('/api/admin/contact/unread');
};

/**
 * Deletes a message by ID
 * Corresponds to: @DeleteMapping("/{id}") in AdminContactController
 */
export const deleteMessage = (id) => {
  return apiClient.delete(`/api/admin/contact/${id}`);
};

/**
 * Marks a message as read
 * Corresponds to: @PutMapping("/{id}/mark-read") in AdminContactController
 */
export const markMessageAsRead = (id) => {
  return apiClient.put(`/api/admin/contact/${id}/mark-read`);
};

// TODO: Add functions for replyToMessage, markAsSpam, etc.