function Checkout() {
  const order = {
    subtotal: 6497,
    delivery: 50,
    total: 6547,
  };

  return (
    <div>
      <h1>Checkout</h1>

      <h3>Delivery Address</h3>
      <p>Arivu Selvan</p>
      <p>Tamil Nadu, India</p>

      <h3>Order Summary</h3>
      <p>Subtotal: ₹{order.subtotal}</p>
      <p>Delivery: ₹{order.delivery}</p>

      <h2>Total: ₹{order.total}</h2>

      <button>Place Order</button>
    </div>
  );
}

export default Checkout;