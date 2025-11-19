import apiClient from './apiClient';

/**
 * Registers a new user
 * Corresponds to: @PostMapping("/register") in AuthController
 */
export const registerUser = (registerData) => {
  // registerData should match your RegisterRequest DTO
  // { name, email, password, studentId, course, year }
  return apiClient.post('/api/auth/register', registerData);
};
// Note: The login function is handled directly in AuthContext.jsx
// but you could move it here if you prefer.