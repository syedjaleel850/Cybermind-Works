import axios from 'axios';

// API service for job management
// In development, the Vite proxy will handle the API prefix
// In production, use the full URL from environment variables
const isDevelopment = import.meta.env.DEV;
const API_BASE_URL = isDevelopment 
  ? ''  // Vite proxy will handle the base URL in development
  : (import.meta.env.VITE_BACKEND_URL || 'https://cybermind-works-rm3w.onrender.com');

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 100000, // 30 second timeout to accommodate render.com cold starts
  withCredentials: false,
});

// Request interceptor to add auth token if available
apiClient.interceptors.request.use(
  (config) => {
    // You can add auth token here if needed
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for better error handling
apiClient.interceptors.response.use(
  (response) => response.data, // Return just the data
  (error) => {
    console.error('API Error:', error);
    
    if (error.response) {
      // Server responded with error status
      const message = error.response.data?.error || error.response.data?.message || `HTTP ${error.response.status}`;
      throw new Error(message);
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('Network error - please check your connection');
    } else {
      // Something else happened
      throw new Error(error.message || 'An unexpected error occurred');
    }
  }
);

class ApiService {
  async request(endpoint, options = {}) {
    try {
      const response = await apiClient({
        url: endpoint,
        ...options,
      });
      return response;
    } catch (error) {
      console.error(`API request failed: ${endpoint}`, error);
      throw error;
    }
  }

  // Job-related API calls
  async getAllJobs(filters = {}) {
    try {
      const params = {};
      
      if (filters.query) params.query = filters.query;
      if (filters.location) params.location = filters.location;
      if (filters.type) params.type = filters.type;
      if (filters.salaryMin !== undefined) params.salaryMin = filters.salaryMin;
      if (filters.salaryMax !== undefined) params.salaryMax = filters.salaryMax;
      
      console.log('Making API request to /api/jobs with params:', params);
      const response = await apiClient({
        method: 'get',
        url: '/api/jobs',
        params
      });
      
      console.log('Raw API response:', response);
      
      // The response is already the data we need due to the response interceptor
      if (!Array.isArray(response)) {
        console.error('Expected array of jobs but got:', response);
        return [];
      }
      
      return response;
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
      // Return empty array instead of throwing to prevent app crash
      return [];
    }
  }

  async createJob(jobData) {
    try {
      return await apiClient.post('/api/jobs', jobData);
    } catch (error) {
      console.error('Failed to create job:', error);
      throw error;
    }
  }

  async getJobById(id) {
    try {
      return await apiClient.get(`/api/jobs/${id}`);
    } catch (error) {
      console.error('Failed to fetch job:', error);
      throw error;
    }
  }

  async updateJob(id, jobData) {
    try {
      return await apiClient.put(`/api/jobs/${id}`, jobData);
    } catch (error) {
      console.error('Failed to update job:', error);
      throw error;
    }
  }

  async deleteJob(id) {
    try {
      return await apiClient.delete(`/api/jobs/${id}`);
    } catch (error) {
      console.error('Failed to delete job:', error);
      throw error;
    }
  }

  // Health check
  async healthCheck() {
    try {
      return await apiClient.get('/api/health');
    } catch (error) {
      console.error('Health check failed:', error);
      throw error;
    }
  }
}

export default new ApiService();
