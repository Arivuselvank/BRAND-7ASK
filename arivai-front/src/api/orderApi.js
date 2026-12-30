import axiosInstance from "./axiosInstance";

// Create New Order
export const createOrder = async (orderData) => {
    const response = await axiosInstance.post("/orders", orderData);
    return response.data;
};

// Get My Orders
export const getMyOrders = async () => {
    const response = await axiosInstance.get("/orders/my-orders");
    return response.data;
};