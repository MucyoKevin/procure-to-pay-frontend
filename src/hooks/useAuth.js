import { useAuthContext } from '../context/AuthContext';

/**
 * Hook to access authentication state and methods
 */
export const useAuth = () => {
  return useAuthContext();
};

