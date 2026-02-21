import axios, { InternalAxiosRequestConfig } from 'axios';

// Define o endereço do servidor backend
const api = axios.create({
  baseURL: 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercetor para adicionar o Token de segurança automaticamente
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Verifica se estamos no navegador (não no servidor)
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('cvsport_token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;