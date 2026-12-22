import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

import Card from "../components/common/Card";
import Button from "../components/common/Button";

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
          <Card className="p-10 text-center">
            <h2 className="mb-3 text-xl font-semibold">
              Your Cart is Empty!
            </h2>

            <p className="mb-5 text-gray-500">
              Add some products to your cart.
            </p>

            <Link to="/products">
              <Button>Continue Shopping</Button>
            </Link>
          </Card>
        ) : (
          <>
            {cartItems.map((item) => (
              <Card
                key={item.id}
                className="mb-5 flex flex-wrap items-center justify-between gap-4"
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

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    onClick={() => decreaseQuantity(item.id)}
                    className="bg-gray-200 text-gray-800 hover:bg-gray-300"
                  >
                    -
                  </Button>

                  <span className="font-bold">
                    {item.quantity}
                  </span>

                  <Button
                    onClick={() => increaseQuantity(item.id)}
                    className="bg-gray-200 text-gray-800 hover:bg-gray-300"
                  >
                    +
                  </Button>

                  <Button
                    onClick={() => removeItem(item.id)}
                    className="bg-red-500 hover:bg-red-600"
                  >
                    Remove
                  </Button>
                </div>
              </Card>
            ))}

            {/* Cart Summary */}
            <Card className="mt-8 text-right">
              <h2 className="mb-5 text-2xl font-bold text-gray-900">
                Total: ₹{total}
              </h2>

              <Link to="/checkout">
                <Button>Proceed to Checkout</Button>
              </Link>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;