
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'https://movierecommender-4ahb.onrender.com';

export const registerUser = async (userData) => {
  return axios.post(`${API_URL}/api/auth/register`, userData);
};

export const loginUser = async (credentials) => {
  return axios.post(`${API_URL}/api/auth/login`, credentials);
};

export const fetchMovies = async () => {
  return axios.get(`${API_URL}/api/movies`);
};

export const getMovieDetails = async (id) => {
  return axios.get(`${API_URL}/api/movies/${id}`);
};
