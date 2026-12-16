import { useParams } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();

  const products = [
    {
      id: 1,
      name: "Running Shoes",
      price: 1499,
      description: "Comfortable running shoes for everyday use.",
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      description: "Smart watch with modern features.",
    },
    {
      id: 3,
      name: "Headphones",
      price: 999,
      description: "Enjoy high-quality sound.",
    },
    {
      id: 4,
      name: "T-Shirt",
      price: 599,
      description: "Comfortable casual wear.",
    },
    {
      id: 5,
      name: "Backpack",
      price: 1299,
      description: "Spacious backpack for everyday use.",
    },
    {
      id: 6,
      name: "Sunglasses",
      price: 799,
      description: "Stylish sunglasses for everyday use.",
    },
  ];

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="mb-6 text-3xl font-black text-gray-900">
          Product Details
        </h1>

        <h2 className="text-2xl font-bold text-purple-600">
          {product.name}
        </h2>

        <p className="mt-3 text-gray-600">
          Product ID: {product.id}
        </p>

        <p className="mt-3 text-2xl font-bold">
          ₹{product.price}
        </p>

        <p className="mt-4 text-gray-600">
          {product.description}
        </p>

      </div>
    </div>
  );
}

export default ProductDetails;