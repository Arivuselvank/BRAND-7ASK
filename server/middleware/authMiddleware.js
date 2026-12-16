
// Import JWT package to verify tokens
const jwt = require("jsonwebtoken");

// Import dotenv to access environment variables
require("dotenv").config();

// Create Authentication Middleware
const authMiddleware = (req, res, next) => {
    try {
        // Get token from Authorization header
        const authHeader = req.headers.authorization;

        // Check whether token exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. No token provided"
            });
        }

        // Extract token from Bearer format
        const token = authHeader.split(" ")[1];

        // Verify JWT token using secret key
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Store decoded user data in request
        req.user = {id:decoded.id,
            role:decoded.role
        };
        // Allow request to continue
        next();

    } catch (error) {
        // Handle invalid or expired token
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

// Export Authentication Middleware
module.exports = authMiddleware;
