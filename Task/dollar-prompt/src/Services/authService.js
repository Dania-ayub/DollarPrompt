import api from './api';

/**
 * Register a new user with the FastAPI backend.
 * @param {Object} userData - User registration data
 * @param {string} userData.firstName
 * @param {string} userData.lastName
 * @param {string} userData.email
 * @param {string} userData.password
 * @returns {Promise<Object>} The response data from the backend
 */
export const signup = async (userData) => {
  const payload = {
    first_name: userData.firstName,
    last_name: userData.lastName,
    email: userData.email,
    password: userData.password,
  };
  
  const response = await api.post('/signup', payload);
  return response.data;
};

/**
 * Authenticate an existing user with the FastAPI backend.
 * @param {Object} credentials - User credentials
 * @param {string} credentials.email
 * @param {string} credentials.password
 * @returns {Promise<Object>} The response data from the backend
 */
export const login = async (credentials) => {
  const payload = {
    email: credentials.email,
    password: credentials.password,
  };
  
  const response = await api.post('/login', payload);
  return response.data;
};
