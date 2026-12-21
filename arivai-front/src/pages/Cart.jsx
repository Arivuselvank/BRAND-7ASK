import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, setCartItems } = useContext(CartContext);

  // Increase quantity
  const increaseQuantity = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product
  const removeItem = (id) => {
    setCartItems((items) =>
      items.filter((item) => item.id !== id)
    );
  };

  // Calculate total
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">
      <div className="mx-auto max-w-5xl">

        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          My Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="rounded-xl bg-white p-10 text-center shadow-sm">
            <h2 className="mb-3 text-xl font-semibold">
              Your Cart is Empty!
            </h2>

            <p className="mb-5 text-gray-500">
              Add some products to your cart.
            </p>

            <Link
              to="/products"
              className="rounded-lg bg-purple-600 px-6 py-3 text-white hover:bg-purple-700"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-6 shadow-sm"
              >
                <div>
                  <h2 className="text-xl font-bold text-gray-800">
                    {item.image} {item.name}
                  </h2>

                  <p className="mt-2 text-gray-600">
                    Price: ₹{item.price}
                  </p>

                  <p className="mt-1 font-semibold text-purple-600">
                    Subtotal: ₹{item.price * item.quantity}
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300"
                  >
                    -
                  </button>

                  <span className="font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="rounded-lg bg-gray-200 px-4 py-2 hover:bg-gray-300"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}

            {/* Cart Summary */}
            <div className="mt-8 rounded-xl bg-white p-6 text-right shadow-sm">

              <h2 className="mb-5 text-2xl font-bold text-gray-900">
                Total: ₹{total}
              </h2>

              <Link
                to="/checkout"
                className="inline-block rounded-lg bg-purple-600 px-8 py-3 font-semibold text-white hover:bg-purple-700"
              >
                Proceed to Checkout
              </Link>

            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default Cart;