export default function MyordersEmpty() {
  return (
    <div className="w-full flex flex-col items-center justify-center py-20 px-4 text-center">
      <img
        className="w-64 sm:w-80 md:w-96 mb-6"
        src="Empty-pana.svg"
        alt="No orders"
      />
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">
        You don’t have any orders yet
      </h1>
      <p className="max-w-md text-slate-500 leading-relaxed mb-6">
        Looks like you haven’t made a purchase yet.  
        Check out our latest collections and find something you’ll love.
      </p>
      <button
        onClick={() => window.location.href = "/home"}
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg transition"
      >
        Start Shopping
      </button>
    </div>
  );
}
