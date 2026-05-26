// frontend/src/config/api.js
// API Configuration - Copy this to your frontend

import axios from 'axios';

// Create axios instance with base configuration
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
API.interceptors.response.use(
  (response) => {
    // Return the data from response
    return response.data;
  },
  (error) => {
    // Log and re-throw errors
    const errorMessage = error.response?.data?.message || error.message;
    console.error('API Error:', errorMessage);
    throw error;
  }
);

export default API;
