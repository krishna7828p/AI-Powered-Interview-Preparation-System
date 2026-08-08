// src/services/AuthService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8083/users";

export const login = async (email, password) => {
  try {
    const response = await axios.get(`${API_BASE_URL}`, {
      params: { email, password },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const signup = async (userData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/add`, userData);
    return response.data;
  } catch (error) {
    throw error;
  }
};
