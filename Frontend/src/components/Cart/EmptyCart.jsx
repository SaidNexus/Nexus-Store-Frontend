import { Link } from "react-router-dom";

export default function EmptyCart() {
  return (
    <div className="w-full flex flex-col items-center justify-center py-20 px-4 text-center">
      <img
        className="w-64 sm:w-80 md:w-96 mb-6"
        src="Empty-rafiki.svg"
        alt="Empty cart"
      />

      <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
        Your cart is empty
      </h1>

      <p className="max-w-md text-slate-500 leading-relaxed mb-6">
        Looks like you haven’t added anything yet.  
        Start exploring and fill your cart with products you’ll love.
      </p>

      <Link
        to="/home"
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg transition"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
