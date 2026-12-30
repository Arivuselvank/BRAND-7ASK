const express = require("express");
const router = express.Router();

// Import Controller
const { createOrder,getMyOrders,getAllOrders, updateOrderStatus } = require("../controllers/OrderController");

// Import Middleware
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const { updateCartQuantity } = require("../controllers/cartController");
router.post("/", authMiddleware, createOrder);
router.get("/my-orders", authMiddleware, getMyOrders);

// Create Order Route
router.post("/", authMiddleware, createOrder);
router.get("/admin-test",authMiddleware,adminMiddleware,(req,res)=>{

    res.status(200).json({message:"Admin access garented"});
})

router.put("/update-status",authMiddleware,adminMiddleware,updateOrderStatus)

router.get("/all",authMiddleware,adminMiddleware,getAllOrders);

module.exports = router;