import axios from 'axios'; // <-- Line 1 must look like this

// Get the base URL from Vite's environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  // This allows cookies to be sent/received (Critical for your session auth)
  withCredentials: true 
});

export default apiClient;