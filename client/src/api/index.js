import axios from 'axios';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001' });

export const getProperties = (params) => api.get('/properties', { params });
export const getProperty = (id) => api.get(`/properties/${id}`);
export const createProperty = (data) => api.post('/properties', data);
export const updateProperty = (id, data) => api.put(`/properties/${id}`, data);
export const deleteProperty = (id) => api.delete(`/properties/${id}`);

export const getUsers = () => api.get('/users');
export const createUser = (data) => api.post('/users', data);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);

export const getMessages = (params) => api.get('/messages', { params });
export const createMessage = (data) => api.post('/messages', data);

export const getFavorites = (params) => api.get('/favorites', { params });
export const createFavorite = (data) => api.post('/favorites', data);
export const deleteFavorite = (id) => api.delete(`/favorites/${id}`);
