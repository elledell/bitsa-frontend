import apiClient from './apiClient';

/**
 * Submits the contact form
 * Corresponds to: @PostMapping in ContactController
 */
export const submitContactMessage = (contactData) => {
  // contactData should match your ContactRequest DTO
  // { name, email, phone, subject, message }
  return apiClient.post('/api/contact', contactData);
};