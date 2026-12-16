// Import User Model
const User = require("../models/User");

// Import bcrypt package
const bcrypt = require("bcryptjs");

// Import JWT package
const jwt = require("jsonwebtoken");

// Register User Controller
const registerUser = async (req, res) => {
    try {
        // Get user details from request body
        const name = req.body.name;
        const email = req.body.email;
        const password = req.body.password;

        // Check required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        // Define email pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Validate email format
        if (!emailPattern.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }
if(password.length<8){
return res.status(400).json({message:"password must be at least 8 characters"})
};
        // Check whether email already exists
        const existingUser = await User.findOne({
            email: email
        });

        // If email exists, stop registration
        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        // Hash password before saving
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new User({
            name: name,
            email: email,
            password: hashedPassword
        });

        // Save user in database
        await newUser.save();

        // Send registration success response
        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        // Handle registration errors
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
};

// Login User Controller
const loginUser = async (req, res) => {
    try {
        // Get email and password from request body
        const email = req.body.email;
        const password = req.body.password;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        // Define email pattern
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Validate email format
        if (!emailPattern.test(email)) {
            return res.status(400).json({
                message: "Please enter a valid email address"
            });
        }
if(password.length<8){
return res.status(400).json({message:"password must be at least 8 characters"})
};
        // Find user using email
        const existingUser = await User.findOne({
            email: email
        });

        // Check whether user exists
        if (!existingUser) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Compare entered password with hashed password
        const isPasswordMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        // Check password validity
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Generate JWT token after successful login
        const token = jwt.sign(
            {
                id: existingUser._id,
                email: existingUser.email,
               role:existingUser.role 
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Send login success response with token
        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (error) {
        // Handle login errors
        res.status(500).json({
            message: "Login failed",
            error: error.message
        });
    }
};

// Export controller functions
module.exports = {
    registerUser,
    loginUser
};