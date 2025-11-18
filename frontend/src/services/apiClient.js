import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:9000';

const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (import.meta.env.DEV) {
      console.error('API Error:', error?.response || error.message);
    }
    return Promise.reject(error);
  },
);

export default apiClient;

