// Import Mongoose
const mongoose = require("mongoose");

// Create Product Schema
const productSchema = new mongoose.Schema({

    // Product name
    name: {
        type: String,
        required: true
    },

    // Product description
    description: {
        type: String,
        required: true
    },

    // Product price
    price: {
        type: Number,
        required: true
    },

    // Product image URL
    image: {
        type: String,
        required: true
    },

    // Product category
    category: {
        type: String,
        required: true
    },

    // Available product stock
    stock: {
        type: Number,
        required: true,
        default: 0
    }

}, { timestamps: true });

// Create Product Model
const Product = mongoose.model("Product", productSchema);

// Export Product Model
module.exports = Product;