import axios from 'axios';

const API_URL = 'http://localhost:3000/api/auth/';

export const register= async (name, email, password) => {
  try {
    const response = await axios.post(API_URL + 'register',  { name, email, password });
    console.log(response.data);
    return response.data;
  } catch (error) {
    throw error.response?.data|| new Error('Registration failed');
  }
};

export const login = async (email, password) => {
    try {
        const response = await axios.post(API_URL + 'login', { email, password });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
        }
        if (response.data.user) {
            localStorage.setItem('user', JSON.stringify(response.data.user));
        }
        return response.data;
    } catch (error) {
        throw error.response?.data || new Error('Login failed');
    }
};

export const getProfile = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        throw new Error('No token found');
    }
    try {
        const response = await axios.get(API_URL + 'profile', {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    }
    catch (error) {
        throw error.response?.data || new Error('Failed to fetch profile');
    }
};

export const updateProfile = async (name, email) => {
    const token = localStorage.getItem('token');
    if (!token) {
        throw new Error('No token found');
    }
    try {
        const response = await axios.put(API_URL + 'update', { name, email }, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        throw error.response?.data || new Error('Failed to update profile');
    }
};

export const deleteAccount = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
        throw new Error('No token found');
    }
    try {
        const response = await axios.delete(API_URL + 'delete', {
            headers: { Authorization: `Bearer ${token}` }
        });
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return response.data;
    }
    catch (error) {
        throw error.response?.data || new Error('Failed to delete account');
    }   
};
export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
};