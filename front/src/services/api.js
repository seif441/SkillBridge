import axios from 'axios';

/**
 * API Configuration for SkillBridge Frontend
 * 
 * Base URL: http://localhost:5005
 * 
 * Available endpoints:
 * - GET  /api/Category                    - Get all categories
 * - GET  /api/Category/{id}               - Get category by ID
 * - GET  /api/Category/with-services      - Get all categories with their services
 * - GET  /api/Category/{id}/with-services - Get category with services by ID
 * - POST /api/Category                    - Create new category (admin)
 * - PUT  /api/Category/{id}               - Update category (admin)
 * - DELETE /api/Category/{id}             - Delete category (admin)
 * 
 * - GET  /api/Service/{serviceId}                     - Get service by ID
 * - GET  /api/Service/Service-by-category/{categoryId} - Get services by category ID
 * - GET  /api/Service/orders/count?serviceId=X       - Get order count for a service
 * - GET  /api/Service/services-with-orders           - Get all services with order counts
 */

// Create axios instance with base URL pointing to backend
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://localhost:7026',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor for adding auth token if available
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Category API calls
export const categoryAPI = {
  getAll: () => apiClient.get('/api/Category'),
  getById: (id) => apiClient.get(`/api/Category/${id}`),
  getAllWithServices: () => apiClient.get('/api/Category/with-services'),
  getByIdWithServices: (id) => apiClient.get(`/api/Category/${id}/with-services`),
  create: (data) => apiClient.post('/api/Category', data),
  update: (id, data) => apiClient.put(`/api/Category/${id}`, data),
  delete: (id) => apiClient.delete(`/api/Category/${id}`),
};

// Service API calls
export const serviceAPI = {
  getAll: () => apiClient.get('/api/Service/services'),
  getById: (serviceId) => apiClient.get(`/api/Service/Service-By-Id/${serviceId}`),
  getByCategory: (categoryId) => apiClient.get(`/api/Service/Service-by-category/${categoryId}`),
  getOrdersCount: (serviceId) => apiClient.get('/api/Service/orders/count', { params: { serviceId } }),
  getServicesWithOrders: () => apiClient.get('/api/Service/services-with-orders'),
};

// Order API calls
export const orderAPI = {
  create: (clientId, serviceId, orderData) => 
    apiClient.post(`/api/Client/${clientId}/AddOrder/${serviceId}`, orderData),
};

export default apiClient;
