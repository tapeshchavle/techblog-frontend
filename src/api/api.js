import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);

// Posts
export const getAllPosts = () => api.get('/posts');
export const getPostById = (id) => api.get(`/posts/${id}`);
export const getPostsByCategory = (catId) => api.get(`/posts/category/${catId}`);
export const getPostsByUser = (userId) => api.get(`/posts/user/${userId}`);
export const createPost = (data) => api.post('/posts', data);

// Categories
export const getCategories = () => api.get('/categories');

// Likes
export const toggleLike = (postId) => api.post('/likes/toggle', { postId });
export const getLikeCount = (postId) => api.get(`/likes/count/${postId}`);

// Users
export const getUserProfile = (id) => api.get(`/users/${id}`);
export const updateUserProfile = (id, data) => api.put(`/users/${id}`, data);

export default api;
