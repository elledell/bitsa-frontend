import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext'; // Adjust this path if needed

/**
 * Custom hook to securely access the AuthContext.
 * This provides an easy way to get the { user, login, logout, isAdmin } object.
 * * It also throws an error if used outside of the AuthProvider,
 * which helps catch bugs early.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    // This usually means you forgot to wrap a component in <AuthProvider>
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};