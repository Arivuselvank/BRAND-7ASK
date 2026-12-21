import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cartItems } = useContext(CartContext);

  const [addressSaved, setAddressSaved] = useState(false);
  const [orderMessage, setOrderMessage] = useState("");
  const [message, setMessage] = useState("");

  const [address, setAddress] = useState({
    fullName: "",
    mobile: "",
    email: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [upiId, setUpiId] = useState("");

  // Price Calculation
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const delivery = cartItems.length > 0 ? 50 : 0;
  const total = subtotal + delivery;

  // Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setAddressSaved(false);
    setMessage("");
    setOrderMessage("");

    setAddress((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save Delivery Address
  const handleAddressSubmit = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setMessage("Your cart is empty!");
      return;
    }

    setAddressSaved(true);
    setMessage("Delivery address saved successfully!");
    setOrderMessage("");
  };

  // Place Order
  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      setOrderMessage("Your cart is empty!");
      return;
    }

    if (!addressSaved) {
      setOrderMessage("Please save your delivery address first.");
      return;
    }

    if (paymentMethod === "UPI" && !upiId.trim()) {
      setOrderMessage("Please enter your UPI ID.");
      return;
    }

    setOrderMessage(
      "Checkout validation successful! Backend integration pending."
    );
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Complete your details to place your order.
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

          {/* Left Section */}
          <div className="space-y-6 lg:col-span-2">

            {/* Delivery Address */}
            <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

              <div className="mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Delivery Address
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter your delivery information.
                </p>
              </div>

              <form
                id="checkout-address-form"
                onSubmit={handleAddressSubmit}
                className="space-y-4"
              >

                {/* Full Name */}
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={address.fullName}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                {/* Mobile and Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Mobile Number
                    </label>

                    <input
                      type="tel"
                      name="mobile"
                      placeholder="10-digit mobile number"
                      value={address.mobile}
                      onChange={handleChange}
                      pattern="[0-9]{10}"
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="Enter email address"
                      value={address.email}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* Street Address */}
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    House / Street Address
                  </label>

                  <textarea
                    name="street"
                    placeholder="Enter your complete address"
                    value={address.street}
                    onChange={handleChange}
                    required
                    rows="3"
                    className={inputClass}
                  />
                </div>

                {/* City and State */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      placeholder="City"
                      value={address.city}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium">
                      State
                    </label>

                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      value={address.state}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>

                </div>

                {/* PIN Code */}
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    PIN Code
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    placeholder="6-digit PIN code"
                    value={address.pincode}
                    onChange={handleChange}
                    pattern="[0-9]{6}"
                    required
                    className={inputClass}
                  />
                </div>

                {/* Save Address Button */}
                <button
                  type="submit"
                  className="rounded-lg bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
                >
                  Save Address
                </button>

                {/* Address Message */}
                {message && (
                  <p className="text-sm font-medium text-green-600">
                    {message}
                  </p>
                )}

              </form>
            </section>

            {/* Payment Method */}
            <section className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

              <h2 className="text-xl font-bold text-gray-900">
                Payment Method
              </h2>

              <p className="mb-5 mt-1 text-sm text-gray-500">
                Choose your preferred payment option.
              </p>

              <div className="space-y-3">

                {/* Cash on Delivery */}
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                    paymentMethod === "COD"
                      ? "border-purple-500 bg-purple-50"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={paymentMethod === "COD"}
                    onChange={(e) => {
                      setPaymentMethod(e.target.value);
                      setOrderMessage("");
                    }}
                    className="accent-purple-600"
                  />

                  <div>
                    <p className="font-semibold text-gray-800">
                      Cash on Delivery
                    </p>

                    <p className="text-xs text-gray-500">
                      Pay when your order arrives.
                    </p>
                  </div>
                </label>

                {/* UPI Payment */}
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                    paymentMethod === "UPI"
                      ? "border-purple-500 bg-purple-50"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="UPI"
                    checked={paymentMethod === "UPI"}
                    onChange={(e) => {
                      setPaymentMethod(e.target.value);
                      setOrderMessage("");
                    }}
                    className="accent-purple-600"
                  />

                  <div>
                    <p className="font-semibold text-gray-800">
                      UPI Payment
                    </p>

                    <p className="text-xs text-gray-500">
                      Google Pay, PhonePe, Paytm.
                    </p>
                  </div>
                </label>

                {/* UPI ID Input */}
                {paymentMethod === "UPI" && (
                  <div>
                    <input
                      type="text"
                      name="upiId"
                      placeholder="Enter UPI ID"
                      value={upiId}
                      onChange={(e) => {
                        setUpiId(e.target.value);
                        setOrderMessage("");
                      }}
                      required
                      className={inputClass}
                    />

                    <p className="mt-2 text-xs text-gray-500">
                      Actual UPI payment requires payment gateway integration.
                    </p>
                  </div>
                )}

                {/* Bank Transfer */}
                <label
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                    paymentMethod === "Bank"
                      ? "border-purple-500 bg-purple-50"
                      : "border-gray-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="Bank"
                    checked={paymentMethod === "Bank"}
                    onChange={(e) => {
                      setPaymentMethod(e.target.value);
                      setOrderMessage("");
                    }}
                    className="accent-purple-600"
                  />

                  <div>
                    <p className="font-semibold text-gray-800">
                      Bank Transfer
                    </p>

                    <p className="text-xs text-gray-500">
                      Bank transfer details will be provided after integration.
                    </p>
                  </div>
                </label>

              </div>
            </section>
          </div>

          {/* Right Section - Order Summary */}
          <aside className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-6">

            <h2 className="mb-5 text-xl font-bold text-gray-900">
              Order Summary
            </h2>

            {cartItems.length === 0 ? (
              <p className="py-5 text-center text-sm text-gray-500">
                Your cart is empty!
              </p>
            ) : (
              <>

                {/* Cart Products */}
                <div className="max-h-80 space-y-4 overflow-y-auto">

                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 border-b border-gray-100 pb-4"
                    >

                      <div className="flex items-center gap-3">

                        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-50 text-2xl">
                          {item.image}
                        </span>

                        <div>
                          <p className="text-sm font-semibold text-gray-800">
                            {item.name}
                          </p>

                          <p className="text-xs text-gray-500">
                            Qty: {item.quantity}
                          </p>
                        </div>

                      </div>

                      <p className="text-sm font-semibold">
                        ₹{item.price * item.quantity}
                      </p>

                    </div>
                  ))}

                </div>

                {/* Price Details */}
                <div className="mt-5 space-y-3 text-sm">

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Subtotal
                    </span>

                    <span className="font-medium">
                      ₹{subtotal}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Delivery
                    </span>

                    <span className="font-medium">
                      ₹{delivery}
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-gray-200 pt-4 text-lg font-bold">
                    <span>Total</span>

                    <span className="text-purple-700">
                      ₹{total}
                    </span>
                  </div>

                </div>

                {/* Save Address Button */}
                <button
                  type="button"
                  onClick={() => {
                    const addressForm = document.getElementById(
                      "checkout-address-form"
                    );

                    if (addressForm) {
                      addressForm.requestSubmit();
                    }
                  }}
                  className="mt-6 w-full rounded-lg bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700"
                >
                  Save Address & Continue
                </button>

                {/* Address Save Feedback */}
                {message && (
                  <p
                    role="status"
                    className="mt-3 text-center text-sm font-medium text-green-600"
                  >
                    {message}
                  </p>
                )}

              </>
            )}

            {/* Place Order Button */}
            <button
              type="button"
              onClick={handlePlaceOrder}
              disabled={cartItems.length === 0}
              className="mt-3 w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Place Order
            </button>

            {/* Order Message */}
            {orderMessage && (
              <p className="mt-3 text-center text-sm font-medium text-purple-700">
                {orderMessage}
              </p>
            )}

            <p className="mt-4 text-center text-xs text-gray-400">
              Secure checkout experience
            </p>

          </aside>

        </div>
      </div>
    </div>
  );
}

export default Checkout;