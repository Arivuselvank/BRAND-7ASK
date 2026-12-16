function MyOrders() {
  const orders = [
    { id: "ORD001", date: "15 Dec 2026", total: 1549, status: "Confirmed" },
    { id: "ORD002", date: "14 Dec 2026", total: 2499, status: "Delivered" },
  ];

  return (
    <div>
      <h1>My Orders</h1>

      {orders.map((order) => (
        <div key={order.id}>
          <h3>Order: {order.id}</h3>
          <p>Date: {order.date}</p>
          <p>Total: ₹{order.total}</p>
          <p>Status: {order.status}</p>
        </div>
      ))}
    </div>
  );
}

export default MyOrders;