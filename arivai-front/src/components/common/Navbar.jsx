import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "My Orders", path: "/my-orders" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* BRAND LOGO */}

        <Link to="/" onClick={() => setMenuOpen(false)}>
          <h1 className="text-2xl font-black text-gray-900">
            BRAND <span className="text-purple-600">7ASK</span>
          </h1>
          <span className="text-xs font-bold tracking-[0.25em] text-purple-500">
            SHOP ARIVAI
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-semibold text-gray-700 transition hover:text-purple-600"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* DESKTOP ACTIONS */}

        <div className="hidden items-center gap-3 sm:flex">
          <Link
            to="/cart"
            className="rounded-xl border border-gray-200 px-4 py-2 font-semibold text-gray-700 hover:border-purple-500 hover:text-purple-600"
          >
            🛒 Cart
          </Link>

          <Link
            to="/login"
            className="rounded-xl bg-purple-600 px-5 py-2.5 font-bold text-white transition hover:bg-purple-700"
          >
            Login
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-2xl text-gray-800 hover:bg-purple-50 sm:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* MOBILE MENU */}

      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-6 py-5 shadow-lg sm:hidden">

          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-gray-700 hover:text-purple-600"
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-gray-700 hover:text-purple-600"
            >
              🛒 Cart
            </Link>

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-purple-600 px-5 py-3 text-center font-bold text-white"
            >
              Login
            </Link>

          </div>

        </div>
      )}

    </nav>
  );
}

export default Navbar;