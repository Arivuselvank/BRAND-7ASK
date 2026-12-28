import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { getSingleProduct } from "../api/productApi";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getSingleProduct(id);
        setProduct(response.product);
      } catch (error) {
        console.error("Product Details Error:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load product details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-lg font-semibold text-purple-600">
          Loading product details...
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-3xl font-bold text-gray-800">
          {error || "Product Not Found!"}
        </h2>

        <Link to="/products" className="mt-5">
          <Button>Back to Products</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-3xl">
        <Card className="p-8">
          <div className="mb-8 flex h-64 items-center justify-center rounded-xl bg-purple-50">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full rounded-xl object-contain"
            />
          </div>

          <h1 className="mb-6 text-3xl font-black text-gray-900">
            Product Details
          </h1>

          <h2 className="text-2xl font-bold text-purple-600">
            {product.name}
          </h2>

          <p className="mt-3 text-gray-600">
            Category: {product.category}
          </p>

          <p className="mt-4 text-3xl font-bold text-gray-900">
            ₹{product.price}
          </p>

          <p className="mt-4 text-gray-600">
            {product.description}
          </p>

          <p className="mt-4 text-gray-600">
            Available Stock: {product.stock}
          </p>

          <Link to="/products" className="mt-8 inline-block">
            <Button>Back to Products</Button>
          </Link>
        </Card>
      </div>
    </div>
  );
}

export default ProductDetails;