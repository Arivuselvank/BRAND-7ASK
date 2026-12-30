const Order = require("../models/Order");
const Cart = require("../models/Cart");

// Create Order
const createOrder = async (req, res) => {
    try {
        const {
            fullName,
            mobile,
            street,
            city,
            state,
            pincode,
            paymentMethod
        } = req.body;

        // Validate Required Fields
        if (
            !fullName ||
            !mobile ||
            !street ||
            !city ||
            !state ||
            !pincode ||
            !paymentMethod
        ) {
            return res.status(400).json({
                message: "All checkout details are required"
            });
        }

        // Validate Payment Method
        if (!["COD", "UPI"].includes(paymentMethod)) {
            return res.status(400).json({
                message: "Invalid payment method"
            });
        }

        // Get User Cart
        const cart = await Cart.findOne({
            user: req.user.id
        }).populate("products.product");

        // Check Cart Empty
        if (!cart || cart.products.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty"
            });
        }

        // Calculate Total Amount
        let totalAmount = 0;

        cart.products.forEach((item) => {
            totalAmount += item.product.price * item.quantity;
        });

        // Add Delivery Charge
        totalAmount += 50;

        // Create New Order
        const order = new Order({
            user: req.user.id,

            products: cart.products.map((item) => ({
                product: item.product._id,
                quantity: item.quantity
            })),

            totalAmount: totalAmount,

            shippingAddress: {
                fullName,
                phone: mobile,
                address: street,
                city,
                state,
                pincode
            },

            paymentMethod: paymentMethod
        });

        // Save Order
        await order.save();

        // Clear Cart
        cart.products = [];
        await cart.save();

        // Send Response
        res.status(201).json({
            message: "Order placed successfully",
            order: order
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to place order",
            error: error.message
        });
    }
};


// Get My Orders
const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).populate("products.product");

        res.status(200).json({
            message: "My orders fetched successfully",
            orders: orders
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch orders",
            error: error.message
        });
    }
};


// Get All Orders (Admin Only)
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("products.product");

        res.status(200).json({
            message: "All orders fetched successfully",
            orders: orders
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch orders",
            error: error.message
        });
    }
};


// Update Order Status (Admin Only)
const updateOrderStatus = async (req, res) => {
    try {
        const { orderId, status } = req.body;

        // Check Required Fields
        if (!orderId || !status) {
            return res.status(400).json({
                message: "Order ID and status are required"
            });
        }

        // Allowed Order Status
        const allowedStatuses = [
            "Pending",
            "Confirmed",
            "Shipped",
            "Delivered",
            "Cancelled"
        ];

        // Validate Status
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid order status"
            });
        }

        // Find and Update Order
        const order = await Order.findByIdAndUpdate(
            orderId,
            { status: status },
            { new: true, runValidators: true }
        );

        // Check Order Exists
        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order status updated successfully",
            order: order
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update order status",
            error: error.message
        });
    }
};


// Export Controller
module.exports = {
    createOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus
};