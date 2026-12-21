import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Products() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");
  const [addedProductId, setAddedProductId] = useState(null);

  const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Running Shoes", price: 1499, image: "👟", category: "Fashion" },
    { id: 2, name: "Smart Watch", price: 2499, image: "⌚", category: "Electronics" },
    { id: 3, name: "Headphones", price: 999, image: "🎧", category: "Electronics" },
    { id: 4, name: "T-Shirt", price: 599, image: "👕", category: "Fashion" },
    { id: 5, name: "Backpack", price: 1299, image: "🎒", category: "Accessories" },
    { id: 6, name: "Sunglasses", price: 799, image: "🕶️", category: "Accessories" },
  ];

  // Search + Category Filter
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
    if (sortOrder === "lowToHigh") {
      return a.price - b.price;
    }

    if (sortOrder === "highToLow") {
      return b.price - a.price;
    }

    return 0;
  });

  // Add to Cart
  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedProductId(product.id);

    setTimeout(() => {
      setAddedProductId(null);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-black text-gray-900">
            Our <span className="text-purple-600">Products</span>
          </h1>

          <p className="mt-3 text-gray-500">
            Discover amazing products at the best prices.
          </p>
        </div>

        {/* Search Box */}
        <div className="mx-auto mb-8 max-w-xl">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
          />
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {["All", "Fashion", "Electronics", "Accessories"].map(
            (category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-6 py-3 font-semibold transition ${
                  selectedCategory === category
                    ? "bg-purple-600 text-white"
                    : "bg-white text-gray-700 hover:bg-purple-100"
                }`}
              >
                {category}
              </button>
            )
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

        {/* Products Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {sortedProducts.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-56 items-center justify-center bg-purple-50 text-7xl">
                  {product.image}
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

                  {/* View Details */}
                  <Link
                    to={`/products/${product.id}`}
                    className="mt-5 block w-full rounded-xl bg-purple-600 py-3 text-center font-bold text-white transition hover:bg-purple-700"
                  >
                    View Details
                  </Link>

                  {/* Add to Cart */}
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`mt-3 w-full rounded-xl py-3 font-bold text-white transition ${
                      addedProductId === product.id
                        ? "bg-gray-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {addedProductId === product.id
                      ? "✓ Added to Cart"
                      : "Add to Cart"}
                  </button>

                </div>
              </div>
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
        )}

      </div>
    </div>
  );
}

export default Products;
