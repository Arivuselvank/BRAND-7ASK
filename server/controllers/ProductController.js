
// Import Product Model
const Product = require("../models/Product");

// Create Product Controller
const createProduct = async (req, res) => {
    try {
        // Get product details from request body
        const name = req.body.name;
        const description = req.body.description;
        const price = req.body.price;
        const image = req.body.image;
        const category = req.body.category;
        const stock = req.body.stock;

        // Create new product
        const newProduct = new Product({
            name: name,
            description: description,
            price: price,
            image: image,
            category: category,
            stock: stock
        });

        // Save product in MongoDB
        await newProduct.save();

        // Send success response
        res.status(201).json({
            message: "Product created successfully",
            product: newProduct
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: "Product creation failed",
            error: error.message
        });
    }
};

// Get All Products Controller
const getAllProducts = async (req, res) => {
    try {
        // Get all products from MongoDB
        const products = await Product.find();

        // Send products as response
        res.status(200).json({
            message: "Products fetched successfully",
            products: products
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: "Failed to fetch products",
            error: error.message
        });
    }
};

// Get Single Product Controller
const getSingleProduct = async (req, res) => {
    try {
        // Get product ID from URL parameters
        const productId = req.params.id;

        // Find product using ID
        const product = await Product.findById(productId);

        // Check whether product exists
        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send product details
        res.status(200).json({
            message: "Product fetched successfully",
            product: product
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: "Failed to fetch product",
            error: error.message
        });
    }
};

// Update Product Controller
const updateProduct = async (req, res) => {
    try {
        // Get product ID from URL parameters
        const productId = req.params.id;

        // Update product details in MongoDB
        const updatedProduct = await Product.findByIdAndUpdate(
            productId,
            {
                // Get updated details from request body
                name: req.body.name,
                description: req.body.description,
                price: req.body.price,
                image: req.body.image,
                category: req.body.category,
                stock: req.body.stock
            },
            {
                // Return updated product
                new: true,

                // Validate updated product fields
                runValidators: true
            }
        );

        // Check whether product exists
        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send updated product response
        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: "Product update failed",
            error: error.message
        });
    }
};

// Delete Product Controller
const deleteProduct = async (req, res) => {
    try {
        // Get product ID from URL parameters
        const productId = req.params.id;

        // Delete product from MongoDB
        const deletedProduct = await Product.findByIdAndDelete(productId);

        // Check whether product exists
        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Send success response
        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: "Product deletion failed",
            error: error.message
        });
    }
};

// Search Products Controller
const searchProducts = async (req, res) => {
    try {
        // Get search keyword from URL query
        const keyword = req.query.keyword;

        // Check search keyword
        if (!keyword) {
            return res.status(400).json({
                message: "Please enter search keyword"
            });
        }

        // Search products by name
        const products = await Product.find({
            name: {
                $regex: keyword,
                $options: "i"
            }
        });

        // Send search results
        res.status(200).json({
            message: "Products searched successfully",
            products: products
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: "Product search failed",
            error: error.message
        });
    }
};
// Filter Products By Category Controller
const filterProductsByCategory = async (req, res) => {
    try {
        // Get category from URL query
        const category = req.query.category;

        // Check category
        if (!category) {
            return res.status(400).json({
                message: "Please select a category"
            });
        }

        // Find products by category
        const products = await Product.find({
            category: category
        });

        // Send filtered products
        res.status(200).json({
            message: "Products filtered successfully",
            products: products
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: "Category filter failed",
            error: error.message
        });
    }
};// Filter Products By Price Controller
const filterProductsByPrice = async (req, res) => {
    try {
        // Get minimum and maximum price from URL
        const minPrice = req.query.minPrice;
        const maxPrice = req.query.maxPrice;

        // Check whether both prices are provided
        if (!minPrice || !maxPrice) {
            return res.status(400).json({
                message: "Please enter minimum and maximum price"
            });
        }

        // Find products within the given price range
        const products = await Product.find({
            price: {
                $gte: Number(minPrice),
                $lte: Number(maxPrice)
            }
        });

        res.status(200).json({
            message: "Products filtered by price successfully",
            products: products
        });

    } catch (error) {
        res.status(500).json({
            message: "Price filter failed",
            error: error.message
        });
    }
};// Combined Search and Filter Controller
const combinedProductFilter = async (req, res) => {
    try {
        // Get values from URL
        const keyword = req.query.keyword;
        const category = req.query.category;
        const minPrice = req.query.minPrice;
        const maxPrice = req.query.maxPrice;

        // Create empty filter object
        const filter = {};

        // Search by product name
        if (keyword) {
            filter.name = {
                $regex: keyword,
                $options: "i"
            };
        }

        // Filter by category
        if (category) {
            filter.category = category;
        }

        // Filter by price range
        if (minPrice || maxPrice) {
            filter.price = {};

            if (minPrice) {
                filter.price.$gte = Number(minPrice);
            }

            if (maxPrice) {
                filter.price.$lte = Number(maxPrice);
            }
        }

        // Find matching products
        const products = await Product.find(filter);

        res.status(200).json({
            message: "Products filtered successfully",
            products: products
        });

    } catch (error) {
        res.status(500).json({
            message: "Combined filter failed",
            error: error.message
        });
    }
};
// Export Product Controllers
module.exports = {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
filterProductsByCategory,
filterProductsByPrice,
combinedProductFilter
};
