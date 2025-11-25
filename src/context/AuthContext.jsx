import { createContext, useContext, useState, useEffect } from 'react';
import { getToken, getUser, setToken, setUser, removeToken, isTokenExpired, decodeToken } from '../services/auth';
import api from '../services/api';

const AuthContext = createContext(null);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [token, setTokenState] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initAuth = () => {
      const storedToken = getToken();
      const storedUser = getUser();

      if (storedToken && !isTokenExpired(storedToken)) {
        setTokenState(storedToken);
        // If user data exists, use it; otherwise decode from token
        if (storedUser) {
          setUserState(storedUser);
        } else {
          // Decode user info from token
          const decoded = decodeToken(storedToken);
          if (decoded) {
            const userFromToken = {
              id: decoded.user_id,
              username: decoded.username,
              email: decoded.email,
              role: decoded.role,
            };
            setUserState(userFromToken);
            setUser(userFromToken);
          }
        }
      } else {
        // Token expired or invalid
        removeToken();
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  // Login function
  const login = async (username, password) => {
    try {
      const response = await api.post('/auth/token/', {
        username: username.trim(),
        password: password,
      });

      const { access, refresh, user: userData } = response.data;
      
      // Backend now returns user object in response
      // Fallback to token decode if user object not present
      const user = userData || (() => {
        const decoded = decodeToken(access);
        return {
          id: decoded.user_id,
          username: decoded.username || username,
          email: decoded.email || username,
          role: decoded.role || 'staff',
        };
      })();
      
      setToken(access);
      setUser(user);
      setTokenState(access);
      setUserState(user);

      return { success: true, user };
    } catch (error) {
      // Better error handling - show specific backend error
      let errorMessage = 'Login failed';
      
      if (error.response) {
        // Backend returned an error response
        const errorData = error.response.data;
        const status = error.response.status;
        const contentType = error.response.headers['content-type'] || '';
        
        // Check if response is HTML (Django error page)
        if (contentType.includes('text/html')) {
          const htmlContent = typeof errorData === 'string' ? errorData : JSON.stringify(errorData);
          
          // Check for database migration errors
          if (htmlContent.includes('no such table') || htmlContent.includes('OperationalError')) {
            errorMessage = 'Database not initialized: The backend database needs to be set up. Please contact the administrator to run database migrations.';
          } else if (htmlContent.includes('DisallowedHost')) {
            errorMessage = 'Backend configuration error: The server domain is not configured. Please contact the administrator.';
          } else {
            errorMessage = 'Server error: The backend encountered an error. Please contact the administrator.';
          }
        } else if (status === 400 && typeof errorData === 'string' && errorData.includes('DisallowedHost')) {
          errorMessage = 'Backend configuration error: The server domain is not configured. Please contact the administrator.';
        } else if (errorData.detail) {
          errorMessage = errorData.detail;
        } else if (errorData.non_field_errors && errorData.non_field_errors.length > 0) {
          errorMessage = errorData.non_field_errors[0];
        } else if (typeof errorData === 'string') {
          // Check for database errors in string response
          if (errorData.includes('no such table') || errorData.includes('OperationalError')) {
            errorMessage = 'Database not initialized: The backend database needs to be set up. Please contact the administrator to run database migrations.';
          } else {
            errorMessage = errorData;
          }
        } else if (status === 400) {
          errorMessage = 'Invalid username or password. Please check your credentials.';
        } else if (status === 401) {
          errorMessage = 'Authentication failed. Please check your credentials.';
        } else if (status === 500) {
          errorMessage = 'Server error. Please try again later.';
        } else {
          errorMessage = `Error: ${status} ${error.response.statusText}`;
        }
      } else if (error.request) {
        // Request was made but no response received
        errorMessage = 'Network error. Please check your connection and try again.';
      } else {
        errorMessage = 'An unexpected error occurred. Please try again.';
      }
      
      console.error('Login error:', error);
      return {
        success: false,
        error: errorMessage,
      };
    }
  };

  // Logout function
  const logout = () => {
    removeToken();
    setTokenState(null);
    setUserState(null);
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return !!token && !isTokenExpired(token);
  };

  // Get user role
  const getUserRole = () => {
    return user?.role || null;
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated,
    getUserRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

