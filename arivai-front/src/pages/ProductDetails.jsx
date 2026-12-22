import { useParams, Link } from "react-router-dom";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

function ProductDetails() {
  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: "Running Shoes",
      price: 1499,
      description: "Comfortable running shoes for everyday use.",
      image: "👟",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      description: "Smart watch with modern features.",
      image: "⌚",
    },
    {
      id: 3,
      name: "Headphones",
      price: 999,
      description: "Enjoy high-quality sound.",
      image: "🎧",
    },
    {
      id: 4,
      name: "T-Shirt",
      price: 599,
      description: "Comfortable casual wear.",
      image: "👕",
    },
    {
      id: 5,
      name: "Backpack",
      price: 1299,
      description: "Spacious backpack for everyday use.",
      image: "🎒",
    },
    {
      id: 6,
      name: "Sunglasses",
      price: 799,
      description: "Stylish sunglasses for everyday use.",
      image: "🕶️",
    },
  ];

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-3xl font-bold text-gray-800">
          Product Not Found!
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
          <div className="mb-8 flex h-64 items-center justify-center rounded-xl bg-purple-50 text-8xl">
            {product.image}
          </div>

          <h1 className="mb-6 text-3xl font-black text-gray-900">
            Product Details
          </h1>

          <h2 className="text-2xl font-bold text-purple-600">
            {product.name}
          </h2>

          <p className="mt-3 text-gray-600">
            Product ID: {product.id}
          </p>

          <p className="mt-4 text-3xl font-bold text-gray-900">
            ₹{product.price}
          </p>

          <p className="mt-4 text-gray-600">
            {product.description}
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