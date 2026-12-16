const express = require("express");
const router = express.Router();

// Import Controller
const { submitPayment, verifyPayment } = require("../controllers/paymentController");

// Import Middleware
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Submit Payment Route
router.post("/submit", authMiddleware, submitPayment);

router.put("/verify",authMiddleware,adminMiddleware,verifyPayment);

module.exports = router;