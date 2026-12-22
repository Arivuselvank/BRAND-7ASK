import Card from "../components/common/Card";

const dashboardStats = [
  {
    title: "Total Orders",
    value: "120",
    icon: "📦",
    description: "All customer orders",
  },
  {
    title: "Total Products",
    value: "85",
    icon: "🛍️",
    description: "Available products",
  },
  {
    title: "Total Users",
    value: "250",
    icon: "👥",
    description: "Registered customers",
  },
  {
    title: "Total Revenue",
    value: "₹1,25,000",
    icon: "💰",
    description: "Total order revenue",
  },
];

const recentOrders = [
  {
    id: "ORD1001",
    customer: "Arun Kumar",
    amount: 3997,
    status: "Delivered",
  },
  {
    id: "ORD1002",
    customer: "Karthik",
    amount: 1248,
    status: "Processing",
  },
  {
    id: "ORD1003",
    customer: "Priya",
    amount: 2499,
    status: "Pending",
  },
  {
    id: "ORD1004",
    customer: "Rahul",
    amount: 1899,
    status: "Cancelled",
  },
];

function AdminDashboard() {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-700";
      case "Processing":
        return "bg-blue-100 text-blue-700";
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-500">
            Welcome back! Here's your store overview.
          </p>
        </div>

        {/* Dashboard Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dashboardStats.map((stat) => (
            <Card key={stat.title} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {stat.value}
                  </h2>
                  <p className="mt-2 text-xs text-gray-400">
                    {stat.description}
                  </p>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-purple-100 text-3xl">
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Recent Orders */}
        <Card className="overflow-hidden p-0">
          <div className="border-b border-gray-200 p-6">
            <h2 className="text-xl font-bold text-gray-900">
              Recent Orders
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest customer orders.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-gray-100 text-sm text-gray-600">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {order.customer}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-800">
                      ₹{order.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          order.status
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default AdminDashboard;