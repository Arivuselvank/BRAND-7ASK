import axiosInstance from "./axiosInstance";

// Get all products
export const getAllProducts = async () => {
  const response = await axiosInstance.get("/products");
  return response.data;
};

// Get single product
export const getSingleProduct = async (productId) => {
  const response = await axiosInstance.get(`/products/${productId}`);
  return response.data;
};

// Search products
export const searchProducts = async (keyword) => {
  const response = await axiosInstance.get("/products/search", {
    params: { keyword },
  });
  return response.data;
};

// Filter by category
export const filterProductsByCategory = async (category) => {
  const response = await axiosInstance.get("/products/category", {
    params: { category },
  });
  return response.data;
};

// Filter by price
export const filterProductsByPrice = async (minPrice, maxPrice) => {
  const response = await axiosInstance.get("/products/price", {
    params: { minPrice, maxPrice },
  });
  return response.data;
};

// Combined search and filter
export const combinedProductFilter = async (filters) => {
  const response = await axiosInstance.get("/products/filter", {
    params: filters,
  });
  return response.data;
};