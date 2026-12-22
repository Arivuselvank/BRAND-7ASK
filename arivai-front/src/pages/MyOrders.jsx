import { Link } from "react-router-dom";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

const orders = [
  {
    id: "ORD1001",
    date: "22 Dec 2026",
    items: [
      { name: "Smart Watch", quantity: 1, price: 1999 },
      { name: "Wireless Earbuds", quantity: 2, price: 999 },
    ],
    total: 3997,
    paymentMethod: "UPI",
    status: "Delivered",
  },
  {
    id: "ORD1002",
    date: "20 Dec 2026",
    items: [{ name: "Casual T-Shirt", quantity: 2, price: 599 }],
    total: 1248,
    paymentMethod: "COD",
    status: "Processing",
  },
];

function MyOrders() {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Processing":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="mt-2 text-gray-500">
            Track and manage your recent orders.
          </p>
        </div>

        {orders.length === 0 ? (
          <Card className="py-12 text-center">
            <div className="mb-4 text-5xl">📦</div>
            <h2 className="text-xl font-semibold text-gray-800">
              No Orders Yet
            </h2>
            <p className="mt-2 text-gray-500">
              You haven't placed any orders yet.
            </p>
            <Link to="/products" className="mt-6 inline-block">
              <Button>Start Shopping</Button>
            </Link>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="p-6">
                <div className="flex flex-col justify-between gap-4 border-b border-gray-200 pb-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">
                      Order #{order.id}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Ordered on {order.date}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-4 py-2 text-sm font-semibold ${getStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="space-y-3 py-5">
                  {order.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-medium text-gray-800">
                          {item.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold text-gray-800">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col justify-between gap-3 border-t border-gray-200 pt-4 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm text-gray-500">
                      Payment: {order.paymentMethod}
                    </p>
                    <p className="mt-1 text-lg font-bold text-purple-700">
                      Total: ₹{order.total.toLocaleString("en-IN")}
                    </p>
                  </div>

                  <Button
                    onClick={() =>
                      alert(`Order Details: ${order.id}`)
                    }
                  >
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;