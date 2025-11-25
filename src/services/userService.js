import api from './api';

/**
 * Register a new user account via backend API
 * @param {Object} data Registration payload expected by backend
 */
export const registerUser = async (data) => {
  const payload = {
    ...data,
    username: data.username.trim(),
    email: data.email.trim(),
  };

  const response = await api.post('/auth/register/', payload);
  return response.data;
};


