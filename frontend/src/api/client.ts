import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Send cookies with requests
});

// We'll set up an interceptor that gets the token from memory
let getAccessTokenFn: (() => string | null) | null = null;

export const setAccessTokenGetter = (fn: () => string | null) => {
  getAccessTokenFn = fn;
};

apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessTokenFn ? getAccessTokenFn() : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Could implement token refresh logic here
    }
    return Promise.reject(error);
  }
);

export default apiClient;