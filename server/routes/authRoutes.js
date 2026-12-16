const express = require("express");
const router = express.Router();
const {registerUser,loginUser
} = require("../controllers/authController");

// Import Authentication Middleware
const authMiddleware = require("../middleware/authMiddleware");

// Register API Route
router.post("/register", registerUser);

// Login API Route
router.post("/login", loginUser);

// Protected Profile API Route
router.get("/profile", authMiddleware, (req, res) => {

    // Send authenticated user details
    res.status(200).json({
        message: "Protected route accessed successfully",
        user: req.user
    });
});

// Export Router
module.exports = router;
