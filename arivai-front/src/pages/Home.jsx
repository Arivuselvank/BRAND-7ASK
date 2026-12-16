function Home() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO SECTION */}

      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-10 lg:py-24">

        {/* LEFT CONTENT */}

        <div>
          <span className="inline-block rounded-full bg-purple-100 px-4 py-2 text-sm font-bold tracking-wide text-purple-700">
            NEW SEASON COLLECTION
          </span>

          <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight text-gray-900 md:text-6xl">
            Shop Smart.
            <br />
            <span className="text-purple-600">
              Live Better.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-500">
            Discover amazing products across fashion,
            electronics, accessories and more.
            Everything you love, all in one place.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <button className="rounded-xl bg-purple-600 px-8 py-4 font-bold text-white shadow-lg shadow-purple-200 transition duration-300 hover:-translate-y-1 hover:bg-purple-700">
              Shop Now →
            </button>

            <button className="rounded-xl border border-gray-300 px-8 py-4 font-bold text-gray-800 transition duration-300 hover:border-purple-600 hover:text-purple-600">
              Explore More
            </button>

          </div>

          <div className="mt-10 flex flex-wrap gap-8">

            <div>
              <h3 className="text-2xl font-black text-gray-900">
                500+
              </h3>
              <p className="text-sm text-gray-500">
                Products
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-black text-gray-900">
                100%
              </h3>
              <p className="text-sm text-gray-500">
                Quality
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-black text-gray-900">
                24/7
              </h3>
              <p className="text-sm text-gray-500">
                Support
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT VISUAL */}

        <div className="relative flex min-h-[350px] items-center justify-center rounded-3xl bg-gradient-to-br from-purple-100 via-indigo-100 to-green-100 p-8 md:min-h-[480px]">

          <div className="absolute right-8 top-8 rounded-2xl bg-white px-5 py-3 shadow-lg">
            <p className="text-xs font-semibold text-gray-500">
              SPECIAL OFFER
            </p>
            <h3 className="text-2xl font-black text-purple-600">
              50% OFF
            </h3>
          </div>

          <div className="text-center">
            <div className="text-8xl md:text-9xl">
              🛍️
            </div>

            <h2 className="mt-6 text-3xl font-black text-gray-900 md:text-4xl">
              BRAND 7ASK
            </h2>

            <p className="mt-2 font-semibold tracking-widest text-purple-700">
              SHOP ARIVAI
            </p>

            <p className="mt-3 text-sm text-gray-600">
              Your Style. Your Choice.
            </p>
          </div>

          <div className="absolute bottom-8 left-8 rounded-xl bg-white px-4 py-3 shadow-lg">
            <p className="text-sm font-bold text-green-600">
              ✓ Quality Products
            </p>
          </div>

        </div>

      </section>


{/* BENEFITS SECTION */}

<section className="border-y border-gray-100 bg-gray-50 px-6 py-12">

  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
        🚚
      </div>
      <div>
        <h3 className="font-bold text-gray-900">Free Delivery</h3>
        <p className="mt-1 text-sm text-gray-500">
          On orders above ₹999
        </p>
      </div>
    </div>

    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl">
        ↩️
      </div>
      <div>
        <h3 className="font-bold text-gray-900">Easy Returns</h3>
        <p className="mt-1 text-sm text-gray-500">
          7-day return policy
        </p>
      </div>
    </div>

    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-3xl">
        🔒
      </div>
      <div>
        <h3 className="font-bold text-gray-900">Secure Payment</h3>
        <p className="mt-1 text-sm text-gray-500">
          Safe and secure checkout
        </p>
      </div>
    </div>

    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-3xl">
        🎧
      </div>
      <div>
        <h3 className="font-bold text-gray-900">24/7 Support</h3>
        <p className="mt-1 text-sm text-gray-500">
          We're here to help
        </p>
      </div>
    </div>

  </div>

</section>


{/* SHOP BY CATEGORY */}

<section className="mx-auto max-w-7xl px-6 py-16">

  <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="font-bold uppercase tracking-widest text-purple-600">
        Explore Collections
      </p>

      <h2 className="mt-2 text-3xl font-black text-gray-900 md:text-4xl">
        Shop by Category
      </h2>

      <p className="mt-2 text-gray-500">
        Find everything you need in one place.
      </p>
    </div>

    <button className="font-bold text-purple-600 transition hover:text-purple-800">
      View All →
    </button>
  </div>

  <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">

    {[
      { name: "Fashion", icon: "👕", color: "bg-purple-100" },
      { name: "Electronics", icon: "🎧", color: "bg-blue-100" },
      { name: "Mobiles", icon: "📱", color: "bg-green-100" },
      { name: "Home & Living", icon: "🏠", color: "bg-orange-100" },
      { name: "Sports", icon: "⚽", color: "bg-pink-100" },
      { name: "Accessories", icon: "👜", color: "bg-yellow-100" },
    ].map((category) => (
      <div
        key={category.name}
        className="group cursor-pointer rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl"
      >
        <div
          className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full ${category.color} text-5xl transition duration-300 group-hover:scale-110`}
        >
          {category.icon}
        </div>

        <h3 className="mt-5 text-sm font-bold text-gray-800">
          {category.name}
        </h3>
      </div>
    ))}

  </div>

</section>


{/* FEATURED PRODUCTS */}

<section className="mx-auto max-w-7xl px-6 py-16">

  <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
    <div>
      <p className="font-bold uppercase tracking-widest text-purple-600">
        Our Collection
      </p>

      <h2 className="mt-2 text-3xl font-black text-gray-900 md:text-4xl">
        Featured Products
      </h2>

      <p className="mt-2 text-gray-500">
        Discover products picked just for you.
      </p>
    </div>

    <button className="font-bold text-purple-600 hover:text-purple-800">
      View All Products →
    </button>
  </div>

  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

    {[
      { id: 1, name: "Running Shoes", price: 1499, oldPrice: 1999, icon: "👟" },
      { id: 2, name: "Smart Watch", price: 2499, oldPrice: 2999, icon: "⌚" },
      { id: 3, name: "Wireless Headphones", price: 999, oldPrice: 1499, icon: "🎧" },
      { id: 4, name: "Travel Backpack", price: 1299, oldPrice: 1799, icon: "🎒" },
    ].map((product) => (

      <div
        key={product.id}
        className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
      >

        <div className="relative flex h-56 items-center justify-center bg-purple-50 text-7xl">

          {product.icon}

          <span className="absolute left-4 top-4 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
            SALE
          </span>

          <button
            aria-label={`Add ${product.name} to wishlist`}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow-sm transition hover:bg-purple-100"
          >
            ♡
          </button>

        </div>

        <div className="p-5">

          <h3 className="text-lg font-bold text-gray-900">
            {product.name}
          </h3>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-xl font-black text-purple-700">
              ₹{product.price}
            </span>

            <span className="text-sm text-gray-400 line-through">
              ₹{product.oldPrice}
            </span>
          </div>

          <button className="mt-5 w-full rounded-xl bg-purple-600 py-3 font-bold text-white transition hover:bg-purple-700">
            View Product
          </button>

        </div>

      </div>

    ))}

  </div>

</section>


{/* SPECIAL OFFERS */}

<section className="mx-auto max-w-7xl px-6 py-12">

  <div className="relative flex flex-col items-center justify-between gap-10 overflow-hidden rounded-3xl bg-gradient-to-r from-purple-700 via-purple-600 to-indigo-600 px-8 py-14 text-white md:flex-row md:px-16">

    <div className="relative z-10 max-w-xl">

      <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-bold tracking-widest">
        LIMITED TIME OFFER
      </span>

      <h2 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
        Special Deals.
        <br />
        Unbeatable Prices.
      </h2>

      <p className="mt-5 text-purple-100">
        Discover amazing deals on your favourite products.
        Shop now and enjoy exciting savings.
      </p>

      <button className="mt-8 rounded-xl bg-white px-8 py-4 font-bold text-purple-700 shadow-lg transition hover:-translate-y-1 hover:bg-purple-50">
        Explore Deals →
      </button>

    </div>

    <div className="relative flex h-56 w-56 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm md:h-64 md:w-64">

      <div className="text-center">
        <p className="font-bold tracking-widest text-purple-100">
          UP TO
        </p>

        <h3 className="text-7xl font-black">
          50%
        </h3>

        <p className="font-bold tracking-widest">
          OFF
        </p>
      </div>

    </div>

  </div>

</section>


{/* FOOTER */}

<footer className="bg-gray-950 px-6 pt-16 text-white">

  <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">

    {/* BRAND */}

    <div>
      <h2 className="text-3xl font-black text-white">
        BRAND <span className="text-purple-400">7ASK</span>
      </h2>

      <p className="mt-2 font-bold tracking-widest text-purple-300">
        SHOP ARIVAI
      </p>

      <p className="mt-5 max-w-xs leading-relaxed text-gray-400">
        Your one-stop destination for quality products,
        amazing deals and a better shopping experience.
      </p>
    </div>

    {/* QUICK LINKS */}

    <div>
      <h3 className="mb-5 text-lg font-bold">Quick Links</h3>

      <div className="flex flex-col gap-3 text-gray-400">
        <a href="/" className="transition hover:text-purple-400">Home</a>
        <a href="/products" className="transition hover:text-purple-400">Products</a>
        <a href="/cart" className="transition hover:text-purple-400">Cart</a>
        <a href="/login" className="transition hover:text-purple-400">Login</a>
      </div>
    </div>

    {/* CUSTOMER SUPPORT */}

    <div>
      <h3 className="mb-5 text-lg font-bold">Customer Support</h3>

      <div className="flex flex-col gap-3 text-gray-400">
        <p>Contact Us</p>
        <p>Shipping Policy</p>
        <p>Return Policy</p>
        <p>Privacy Policy</p>
      </div>
    </div>

    {/* NEWSLETTER */}

    <div>
      <h3 className="mb-5 text-lg font-bold">Stay Connected</h3>

      <p className="mb-4 text-gray-400">
        Get updates about new products and special offers.
      </p>

      <div className="flex overflow-hidden rounded-xl border border-gray-700">
        <input
          type="email"
          placeholder="Enter your email"
          className="min-w-0 flex-1 bg-gray-900 px-3 py-3 text-sm outline-none placeholder:text-gray-500"
        />

        <button className="bg-purple-600 px-4 font-bold transition hover:bg-purple-700">
          Join
        </button>
      </div>
    </div>

  </div>

  {/* COPYRIGHT */}

  <div className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
    © 2026 BRAND 7ASK | SHOP ARIVAI. All rights reserved.
  </div>

</footer>


    </main>
  );
}

export default Home;