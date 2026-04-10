export default function NotFound() {
  return (
    <div className="bg-gradient-to-br from-blue-50 via-slate-50 to-blue-100 min-h-screen">

      {/* Main */}
      <main className="flex items-center justify-center min-h-[calc(100vh-73px)] px-6">
        <div className="text-center max-w-lg">

          {/* Card */}
          <div className="relative inline-block mb-10">
            <div className="w-48 h-48 bg-white rounded-3xl shadow-sm border border-gray-100 flex items-center justify-center mx-auto relative">
              <span className="text-7xl font-extrabold text-blue-600 select-none leading-none">404</span>

              <div className="absolute -top-3 -right-3 bg-white border border-gray-100 shadow-sm rounded-xl px-3 py-1.5 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-xs font-medium text-gray-500">Not Found</span>
              </div>

              <div className="absolute -bottom-3 -left-3 bg-blue-600 rounded-xl px-3 py-1.5">
                <span className="text-xs font-semibold text-white">Page Missing</span>
              </div>
            </div>
          </div>

          {/* Text */}
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Oops! Page not found
          </h1>
          <p className="text-gray-500 text-base font-light leading-relaxed mb-8">
            The page you're looking for doesn't exist or has been moved.
            Let's get you back to shopping.
          </p>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <a href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors duration-200">
              Back to Home
            </a>
            <a href="/categories/Phones/13"
              className="bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm px-6 py-3 rounded-xl border border-gray-200 transition-colors duration-200">
              Browse Products
            </a>
          </div>

        </div>
      </main>
    </div>
  );
}