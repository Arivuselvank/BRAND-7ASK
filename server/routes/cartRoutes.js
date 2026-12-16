const express = require("express");
const router = express.Router();

const { 
    addToCart,
    getCart,
    updateCartQuantity,
    removeCartItem,
    clearCart 
    } = require("../controllers/cartController");

    const authMiddleware = require("../middleware/authMiddleware");


// Add Product To Cart
router.post("/add", authMiddleware, addToCart);
router.get("/",authMiddleware,getCart);
router.put("/update",authMiddleware,updateCartQuantity);
router.delete("/remove",authMiddleware,removeCartItem);
router.delete("/clear",authMiddleware,clearCart);

module.exports = router;