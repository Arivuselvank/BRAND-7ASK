import { useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "Running Shoes", price: 1499, image: "👟", category: "Fashion" },
    { id: 2, name: "Smart Watch", price: 2499, image: "⌚", category: "Electronics" },
    { id: 3, name: "Headphones", price: 999, image: "🎧", category: "Electronics" },
    { id: 4, name: "T-Shirt", price: 599, image: "👕", category: "Fashion" },
    { id: 5, name: "Backpack", price: 1299, image: "🎒", category: "Accessories" },
    { id: 6, name: "Sunglasses", price: 799, image: "🕶️", category: "Accessories" },
  ];

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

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
        <div className="mx-auto mb-10 max-w-xl">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
          />
        </div>

        {/* Product Count */}
        <p className="mb-6 text-gray-500">
          Showing {filteredProducts.length} products
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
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

                  <Link
                    to={`/products/${product.id}`}
                    className="mt-5 block w-full rounded-xl bg-purple-600 py-3 text-center font-bold text-white transition hover:bg-purple-700"
                  >
                    View Details
                  </Link>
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