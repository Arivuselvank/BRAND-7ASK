// Import Express
const express = require("express");

// Create Router object
const router = express.Router();

// Import Product Controllers
const {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    filterProductsByCategory,
    filterProductsByPrice,
    combinedProductFilter
} = require("../controllers/ProductController");

// Create Product API
router.post("/", createProduct);

// Get All Products API
router.get("/", getAllProducts);

// Search Product API
router.get("/search", searchProducts);

//category
router.get("/category",filterProductsByCategory);

//filterbyprice
router.get("/price", filterProductsByPrice);

//combainedFilder
router.get("/filter", combinedProductFilter);

// Get Single Product API
router.get("/:id", getSingleProduct);

// Update Product API
router.put("/:id", updateProduct);

// Delete Product API
router.delete("/:id", deleteProduct);

// Export Product Router
module.exports = router;