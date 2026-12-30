import { useEffect } from "react";

function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 4000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white px-4">

      {/* Background Design */}
      <div className="absolute top-0 left-0 w-48 h-32 bg-gradient-to-br from-red-700 via-red-500 to-transparent rounded-br-[100%] opacity-90" />
      <div className="absolute bottom-0 right-0 w-48 h-32 bg-gradient-to-tl from-black via-red-700 to-transparent rounded-tl-[100%] opacity-90" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center animate-[fadeIn_0.8s_ease-out]">

        {/* Heart Shopping Bag Logo */}
        <svg viewBox="0 0 220 170" className="w-24 sm:w-28 mb-3">
          <defs>
            <linearGradient id="bag" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff1744" />
              <stop offset="100%" stopColor="#750018" />
            </linearGradient>
          </defs>

          <path d="M18 35 H48 L68 115 H173 L194 62 H58"
            stroke="#171717" strokeWidth="12"
            strokeLinecap="round" strokeLinejoin="round" />

          <path d="M75 115 L173 115 L184 130 H82Z" fill="#171717" />
          <circle cx="91" cy="145" r="11" fill="#171717" />
          <circle cx="164" cy="145" r="11" fill="#171717" />

          <path d="M91 15 C91 -5 135 -5 135 15"
            stroke="#171717" strokeWidth="8" fill="none" />

          <rect x="82" y="15" width="62" height="60" rx="9" fill="url(#bag)" />

          <path d="M113 58 C105 49 92 39 99 30 C104 24 112 29 113 34 C117 27 127 25 131 32 C137 42 120 53 113 58Z"
            fill="white" />
        </svg>

        {/* Brand */}
        <h1 className="text-3xl sm:text-4xl font-black italic tracking-tighter">
          <span className="bg-gradient-to-r from-red-500 to-red-800 bg-clip-text text-transparent">
            BRAND
          </span>
          <span className="bg-gradient-to-r from-gray-700 to-black bg-clip-text text-transparent">
            7ASK
          </span>
        </h1>

        {/* HEART CART */}
        <div className="mt-3 px-7 py-2 rounded-full bg-gradient-to-r from-red-500 via-red-700 to-black shadow-lg">
          <h2 className="text-sm font-extrabold tracking-[0.25em] text-white">
            HEART CART
          </h2>
        </div>

        {/* Tagline */}
        <p className="mt-4 text-xs font-bold tracking-[0.2em] text-gray-800">
          SHOP SMART
          <span className="mx-2 text-red-600">♥</span>
          LIVE BETTER
        </p>

        {/* Loading Bar */}
        <div className="mt-9 w-full max-w-xs h-2 rounded-full bg-gray-200 overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-red-500 via-red-700 to-black animate-[loading_4s_linear_forwards]" />
        </div>

        {/* Loading Text */}
        <div className="mt-5 flex items-center justify-center gap-3">
          <div className="w-5 h-5 rounded-full border-[3px] border-red-100 border-t-red-600 border-r-black animate-spin" />

          <p className="text-xs font-semibold text-gray-700">
            Loading your shopping experience...
          </p>
        </div>

      </div>

      <style>{`
        @keyframes loading {
          from { width: 0%; }
          to { width: 100%; }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

    </div>
  );
}

export default SplashScreen;