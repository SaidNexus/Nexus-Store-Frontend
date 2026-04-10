import { useParams } from "react-router";
import { useEffect, useState, useContext } from "react";
import api from "../Api/api";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import ProductCard from "../Home/ProductCard";
import { ProductContext } from "../Context/ProductContext";
import CardSkeleton from "../Home/CardSkeleton";
import EmptySearch from "./EmptySearch";

export default function Search() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const { isLoading } = useContext(ProductContext);
  const { searchWords } = useParams();
  const [searchProducts, setSearchProducts] = useState(null);
  const [searchProductsLoading, setSearchProductsLoading] = useState(true);

  useEffect(() => {
    setSearchProductsLoading(true);
    const getSearch = async () => {
      try {
        const response = await api.get("/products/search", {
          params: {
            q: searchWords,
            page: page,
            limit: 20,
          },
        });
        setSearchProducts(response.data.data);
      } catch (err) {
        console.error("Search failed", err);
      } finally {
        setSearchProductsLoading(false);
      }
    };
    getSearch();
    window.scrollTo(0, 0);
  }, [searchWords, page]);

  if (!isLoading && searchProducts?.products?.length === 0) {
    return <EmptySearch />;
  }

  return (
    <div className=" min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 md:py-20 lg:py-24 mt-10">
        {/* Header Section */}
        <div className="space-y-3 mb-12">
          <div className="flex space-x-2 items-center text-slate-500 text-sm">
            <p
              onClick={() => navigate("/home")}
              className="hover:text-blue-600 hover:cursor-pointer transition-all"
            >
              Home
            </p>
            <ChevronRight size={14} />
            <p>Search</p>
            <ChevronRight size={14} />
            <p className="text-blue-600 font-semibold">{searchWords}</p>
          </div>
          <h1 className="capitalize text-3xl md:text-4xl font-bold text-slate-800">
            Results for "{searchWords}"
          </h1>

          <div className="flex space-x-2 items-center text-slate-500 mt-2">
            <p>Showing</p>
            <p className="font-semibold text-slate-800">
              {searchProducts?.total}
            </p>
            <p>Products found</p>
          </div>
        </div>

        {/* Grid Layout */}
        <div
          className="
            grid 
            grid-cols-2
            sm:grid-cols-3 
            md:grid-cols-4 
            lg:grid-cols-5
            gap-6 
            justify-items-center
          "
        >
          {searchProductsLoading
            ? Array.from({ length: 20 }).map((_, i) => <CardSkeleton key={i} />)
            : searchProducts?.products?.map((item) => (
                <ProductCard key={item?.id} item={item} />
              ))}
        </div>

        {/* Pagination */}
        {searchProducts?.total > 0 && (
          <div className="flex gap-4 mt-16 items-center justify-center">
            <button
              disabled={!searchProducts?.has_prev}
              onClick={() => setPage((p) => p - 1)}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                searchProducts?.has_prev
                  ? "bg-white border border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 shadow-sm"
                  : "bg-slate-300 text-white cursor-not-allowed opacity-50"
              }`}
            >
              Previous
            </button>
            <span className="text-sm font-medium text-slate-500">
              Page {page}
            </span>
            <button
              disabled={!searchProducts?.has_next}
              onClick={() => setPage((p) => p + 1)}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                searchProducts?.has_next
                  ? "bg-white border border-slate-200 text-slate-700 hover:border-blue-500 hover:text-blue-600 shadow-sm"
                  : "bg-slate-300 text-white cursor-not-allowed opacity-50"
              }`}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
