import axiosInstance from "./axiosInstance";

// Register API
export const registerUser = async (userData) => {
  const response = await axiosInstance.post("/auth/register", userData);
  return response.data;
};

// Login API
export const loginUser = async (loginData) => {
  const response = await axiosInstance.post("/auth/login", loginData);

  // Save JWT token in localStorage
  if (response.data.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response.data;
};

// Get User Profile API (Protected)
export const getUserProfile = async () => {
  const response = await axiosInstance.get("/auth/profile");
  return response.data;
};