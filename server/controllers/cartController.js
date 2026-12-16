
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Add Product To Cart
const addToCart = async (req, res) => {
    try {
        // Get product ID and quantity from request body
        const productId = req.body.productId;
        const quantity = req.body.quantity || 1;

        // Check whether product ID is provided
        if (!productId) {
            return res.status(400).json({
                message: "Product ID is required"
            });
        }

        // Check whether product exists
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Find cart using logged-in user ID
        let cart = await Cart.findOne({
            user: req.user.id
        });

        // Create new cart if cart does not exist
        if (!cart) {
            cart = new Cart({
                user: req.user.id,
                products: []
            });
        }

        // Check whether product already exists in cart
        const existingProduct = cart.products.find(
            (item) => item.product.toString() === productId
        );

        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
            cart.products.push({
                product: productId,
                quantity: quantity
            });
        }

        // Save cart
        await cart.save();

        res.status(200).json({
            message: "Product added to cart successfully",
            cart: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add product to cart",
            error: error.message
        });
    }
};

// Get User Cart
const getCart = async (req, res) => {
    try {
        // Find cart using logged-in user ID
        const cart = await Cart.findOne({
            user: req.user.id
        }).populate("products.product");

        // Check whether cart exists
        if (!cart) {
            return res.status(404).json({
                message: "Cart is empty"
            });
        }

        // Send cart details
        res.status(200).json({
            message: "Cart fetched successfully",
            cart: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch cart",
            error: error.message
        });
    }
};
// Update Cart Product Quantity
const updateCartQuantity = async (req, res) => {
    try {
        // Get product ID and quantity from request body
        const productId = req.body.productId;
        const quantity = req.body.quantity;

        // Check required fields
        if (!productId || quantity === undefined) {
            return res.status(400).json({
                message: "Product ID and quantity are required"
            });
        }

        // Validate quantity
        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1"
            });
        }

        // Find user's cart
        const cart = await Cart.findOne({
            user: req.user.id
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        // Find product inside cart
        const cartProduct = cart.products.find(
            (item) => item.product.toString() === productId
        );

        if (!cartProduct) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        // Update quantity
        cartProduct.quantity = quantity;

        // Save updated cart
        await cart.save();

        // Send success response
        res.status(200).json({
            message: "Cart quantity updated successfully",
            cart: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update cart quantity",
            error: error.message
        });
    }
};
// Remove Product From Cart
const removeCartItem = async (req, res) => {
    try {
        // Get product ID from request body
        const productId = req.body.productId;

        // Check product ID
        if (!productId) {
            return res.status(400).json({
                message: "Product ID is required"
            });
        }

        // Find user's cart
        const cart = await Cart.findOne({
            user: req.user.id
        });

        // Check cart exists
        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        // Check whether product exists in cart
        const productExists = cart.products.some(
            (item) => item.product.toString() === productId
        );

        if (!productExists) {
            return res.status(404).json({
                message: "Product not found in cart"
            });
        }

        // Remove product from cart
        cart.products = cart.products.filter(
            (item) => item.product.toString() !== productId
        );

        // Save updated cart
        await cart.save();

        res.status(200).json({
            message: "Product removed from cart successfully",
            cart: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to remove product from cart",
            error: error.message
        });
    }
};

// Clear User Cart
const clearCart = async (req, res) => {
    try {
        // Find logged-in user's cart
        const cart = await Cart.findOne({
            user: req.user.id
        });

        // Check whether cart exists
        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        // Remove all products from cart
        cart.products = [];

        // Save updated cart in database
        await cart.save();

        // Send success response
        res.status(200).json({
            message: "Cart cleared successfully",
            cart: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to clear cart",
            error: error.message
        });
    }
};
// Export Controllers
module.exports = {
    addToCart,
    getCart,
    updateCartQuantity,
    removeCartItem,
    clearCart
};