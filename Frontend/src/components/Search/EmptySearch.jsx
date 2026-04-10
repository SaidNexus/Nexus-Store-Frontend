import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { Search, ShoppingBag } from "lucide-react";

export default function EmptySearch() {
  const { searchWords } = useParams();

  return (
    <div className="bg-white min-h-[70vh] flex items-center justify-center py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 w-full text-center">
        <div className="flex flex-col items-center justify-center py-12">
          {/* Icon/Illustration Area */}
          <div className="relative mb-8">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center">
              <Search className="w-10 h-10 text-slate-300" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center border border-slate-50">
              <span className="text-xl">🔍</span>
            </div>
          </div>

          <h1 className="text-2xl md:text-4xl font-bold text-slate-800 mb-4">
            0 results found for "{searchWords}"
          </h1>

          <p className="max-w-md mx-auto text-slate-500 text-base md:text-lg leading-relaxed mb-10">
            We couldn't find exactly what you're looking for. <br className="hidden md:block" />
            Check your spelling, try broader search terms, or explore our latest products.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/home"
              className="
                w-full sm:w-auto
                px-8 py-3.5 
                bg-blue-600 text-white font-semibold 
                rounded-xl shadow-lg shadow-blue-600/20 
                hover:bg-blue-500 hover:shadow-xl transition-all duration-300
                active:scale-95
              "
            >
              Back to Home
            </Link>

            <Link
              to="/home"
              className="
                w-full sm:w-auto
                flex items-center justify-center gap-2
                px-8 py-3.5 
                bg-white text-slate-700 font-semibold 
                border border-slate-200
                rounded-xl hover:bg-slate-50 transition-all duration-300
              "
            >
              <ShoppingBag size={18} />
              Continue Shopping
            </Link>
          </div>

          {/* Suggestions */}
          <div className="mt-16 pt-8 border-t border-slate-100 max-w-lg mx-auto w-full">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">
              Quick Suggestions
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
              {['Headphones', 'Smartphones', 'Watches', 'Accessories'].map((term) => (
                <Link
                  key={term}
                  to={`/search/${term}`}
                  className="px-4 py-1.5 bg-slate-50 text-slate-600 text-xs font-medium rounded-full hover:bg-blue-50 hover:text-blue-600 transition-colors"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
