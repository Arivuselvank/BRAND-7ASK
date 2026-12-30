import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

import { getAllProducts } from "../api/productApi";

import Input from "../components/common/Input";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

function Products() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [addedProductId, setAddedProductId] = useState(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useContext(CartContext);

  // Fetch Products From Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await getAllProducts();

        setProducts(response.products || []);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Failed to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Search and Category Filter
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Price Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "lowToHigh") return a.price - b.price;
    if (sortOrder === "highToLow") return b.price - a.price;
    return 0;
  });

  // Add Product To Cart
  const handleAddToCart = (product) => {
    addToCart(product);

    setAddedProductId(product._id);

    setTimeout(() => {
      setAddedProductId(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-black text-gray-900">
            Our <span className="text-purple-600">Products</span>
          </h1>

          <p className="mt-3 text-gray-500">
            Discover amazing products at the best prices.
          </p>
        </div>

        {/* Search */}
        <div className="mx-auto mb-8 max-w-xl">
          <Input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="py-4"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {["All", "Fashion", "Electronics", "Accessories"].map(
            (category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-6 py-3 font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-purple-600 text-white shadow-lg ring-2 ring-purple-300 scale-105"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {category}
                </button>
              );
            }
          )}
        </div>

        {/* Price Sorting */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-gray-500">
            Showing {sortedProducts.length} products
          </p>

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-gray-700 outline-none focus:border-purple-500"
          >
            <option value="default">Default Sorting</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-16 text-center text-lg text-gray-500">
            Loading products...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="py-16 text-center text-red-600">
            {error}
          </p>
        )}

        {/* Products Grid */}
        {!loading && !error && (
          sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sortedProducts.map((product) => (
                <Card
                  key={product._id}
                  className="overflow-hidden p-0 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-56 items-center justify-center bg-purple-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-5">
                    <span className="text-sm font-semibold text-purple-600">
                      {product.category}
                    </span>

                    <h2 className="mt-2 text-xl font-bold text-gray-900">
                      {product.name}
                    </h2>

                    <p className="mt-3 text-2xl font-black text-gray-900">
                      ₹{product.price}
                    </p>

                    <Link
                      to={`/products/${product._id}`}
                      className="mt-5 block w-full rounded-xl bg-purple-600 py-3 text-center font-bold text-white transition hover:bg-purple-700"
                    >
                      View Details
                    </Link>

                    <Button
                      onClick={() => handleAddToCart(product)}
                      className={`mt-3 w-full ${
                        addedProductId === product._id
                          ? "bg-gray-700 hover:bg-gray-700"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                    >
                      {addedProductId === product._id
                        ? "✓ Added to Cart"
                        : "Add to Cart"}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <h2 className="text-2xl font-bold text-gray-800">
                No Products Found!
              </h2>

              <p className="mt-2 text-gray-500">
                Try searching with another product name.
              </p>
            </div>
          )
        )}

      </div>
    </div>
  );
}

export default Products;