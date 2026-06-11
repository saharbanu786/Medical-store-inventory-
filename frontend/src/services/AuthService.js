import axios from "axios";

const API = "http://localhost:5000/api/auth";

// CREATE AXIOS INSTANCE (better practice)
const api = axios.create({
  baseURL: API,
  headers: {
    "Content-Type": "application/json",
  },
});

// REGISTER
export const registerUser = async (userData) => {
  try {
    const response = await api.post("/register", userData);
    return response.data;
  } catch (error) {
    // Proper error handling
    throw error.response?.data || { message: "Registration failed" };
  }
};

// LOGIN
export const loginUser = async (userData) => {
  try {
    const response = await api.post("/login", userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Login failed" };
  }
};