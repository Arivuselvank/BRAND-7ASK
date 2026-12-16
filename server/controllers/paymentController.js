const Payment = require("../models/Payment");
const Order = require("../models/Order");

// Submit Payment
const submitPayment = async (req, res) => {
    try {
        const { orderId, upiReference } = req.body;

        // Check Required Fields
        if (!orderId || !upiReference) {
            return res.status(400).json({
                message: "Order ID and UPI Reference are required"
            });
        }

        // Find Order
        const order = await Order.findOne({
            _id: orderId,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        // Check Existing Payment
        const existingPayment = await Payment.findOne({
            order: orderId
        });

        if (existingPayment) {
            return res.status(400).json({
                message: "Payment already submitted"
            });
        }

        // Create Payment
        const payment = new Payment({
            order: orderId,
            user: req.user.id,
            amount: order.totalAmount,
            paymentMethod: "UPI",
            upiReference: upiReference
        });

        // Save Payment
        await payment.save();

        res.status(201).json({
            message: "Payment submitted successfully. Waiting for admin verification",
            payment: payment
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to submit payment",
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

// Verify Payment (Admin Only)
const verifyPayment = async (req, res) => {
    try {
        const { paymentId, status } = req.body;

        // Check Required Fields
        if (!paymentId || !status) {
            return res.status(400).json({
                message: "Payment ID and status are required"
            });
        }

        // Validate Payment Status
        if (!["Paid", "Failed"].includes(status)) {
            return res.status(400).json({
                message: "Invalid payment status"
            });
        }

        // Find Payment
        const payment = await Payment.findById(paymentId);

        if (!payment) {
            return res.status(404).json({
                message: "Payment not found"
            });
        }

        // Update Payment Status
        payment.status = status;
        await payment.save();

        // Update Related Order
        const order = await Order.findById(payment.order);

        if (order) {
            order.paymentStatus = status;

            if (status === "Paid") {
                order.status = "Confirmed";
            }

            await order.save();
        }

        res.status(200).json({
            message: "Payment verification completed",
            payment: payment
        });

    } catch (error) {
        res.status(500).json({
            message: "Payment verification failed",
            error: error.message
        });
    }
};

// Export Controller
module.exports = {
    submitPayment,
    getMyOrders,
    verifyPayment
};