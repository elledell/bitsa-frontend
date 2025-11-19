import apiClient from './apiClient';

// ==============================
// 🔒 ADMIN FUNCTIONS
// ==============================

// Get ALL events (past & future) for the admin list
export const getAllEventsAdmin = () => {
  return apiClient.get('/api/admin/events/all');
};

// Get a single event for editing
export const getEventById = (id) => {
  return apiClient.get(`/api/admin/events/${id}`);
};

// Create a new event
export const createEvent = (eventData) => {
  return apiClient.post('/api/admin/events', eventData);
};

// Update an existing event
export const updateEvent = (id, eventData) => {
  return apiClient.put(`/api/admin/events/${id}`, eventData);
};

// Delete an event
export const deleteEvent = (id) => {
  return apiClient.delete(`/api/admin/events/${id}`);
};

// Get the list of types (Workshop, Hackathon, etc.) for the dropdown
export const getAllEventTypes = () => {
  return apiClient.get('/api/event-types');
};


// ==============================
// 🌍 PUBLIC FUNCTIONS (These were missing!)
// ==============================

// Get upcoming events for the public events page
export const getAllUpcomingEvents = () => {
  return apiClient.get('/api/events');
};

// Get a single event by its slug (e.g., /events/react-workshop)
export const getEventBySlug = (slug) => {
  return apiClient.get(`/api/events/${slug}`);
};

// Register the logged-in user for an event
export const registerForEvent = (eventId) => {
  return apiClient.post(`/api/events/${eventId}/register`);
};

// Get the logged-in user's registrations
export const getUserRegistrations = () => {
  return apiClient.get('/api/events/my-registrations');
};