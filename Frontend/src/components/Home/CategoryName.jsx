import { useParams } from "react-router";
import { useEffect, useState, useContext } from "react";
import api from "../Api/api";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import ProductCard from "./ProductCard";
import { ProductContext } from "../Context/ProductContext";
import CardSkeleton from "./CardSkeleton";

export default function CategoryName() {
  const { categoryNameLoading, setCategoryNameLoading } =
    useContext(ProductContext);
  const [categoryProducts, setCategoryProducts] = useState({
    data: { products: [], total: 0 },
  });
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const { categoryName, id } = useParams();

  useEffect(() => {
    setCategoryNameLoading(true);
    if (id === "newArrivals") {
      const getProducts = async () => {
        try {
          const response = await api.get(`/products/new-arrivals`, {
            params: {
              page,
              page_size: 40,
            },
          });
          setCategoryProducts(response.data);
          setCategoryNameLoading(false);
        } catch (err) {
          if (import.meta.env.DEV) console.error("Category fetch error:", err);
        }
      };
      getProducts();
      window.scrollTo(0, 0);
    } else if (id === "bestDeals") {
      const getProducts = async () => {
        setCategoryNameLoading(true);
        try {
          const response = await api.get(`/products/best-deals`, {
            params: {
              page,
              page_size: 40,
            },
          });
          setCategoryProducts(response.data);
          setCategoryNameLoading(false);
        } catch (err) {
          if (import.meta.env.DEV)
            console.error("Best deals fetch error:", err);
        }
      };
      getProducts();
      window.scrollTo(0, 0);
    } else {
      setCategoryNameLoading(true);
      const getProducts = async () => {
        try {
          const response = await api.get(`/categories/${id}/products`, {
            params: {
              page,
              page_size: 40,
            },
          });
          setCategoryProducts(response.data);
          setCategoryNameLoading(false);
        } catch (err) {
          if (import.meta.env.DEV)
            console.error("Popular items fetch error:", err);
        }
      };
      getProducts();
      window.scrollTo(0, 0);
    }
  }, [id, page]);

  return (
    <div className="min-h-screen py-25">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 mb-30 ">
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
            <p>Category</p>
            <ChevronRight size={14} />
            <p className="text-blue-600 font-semibold capitalize">
              {categoryName}
            </p>
          </div>
          <h1 className="capitalize text-3xl md:text-4xl font-bold text-slate-800">
            {categoryName}
          </h1>
          <div className="flex space-x-2 items-center text-slate-500 mt-2">
            <p>Showing</p>{" "}
            <p className="font-semibold text-slate-800">
              {categoryProducts?.data?.total}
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
            sm:gap-7
            gap-x-10
            gap-y-2.5
            justify-items-center
          "
        >
          {categoryNameLoading
            ? Array.from({ length: 20 }).map((_, i) => <CardSkeleton key={i} />)
            : categoryProducts?.data?.products?.map((item) => (
                <ProductCard key={item?.id} item={item} fullWidth={true} />
              ))}
        </div>

        {/* Pagination */}
        {categoryProducts?.data?.total > 0 && (
          <div className="flex gap-4 mt-16 items-center justify-center">
            <button
              disabled={!categoryProducts.has_prev}
              onClick={() => setPage((p) => p - 1)}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                categoryProducts.has_prev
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
              disabled={!categoryProducts.has_next}
              onClick={() => setPage((p) => p + 1)}
              className={`px-6 py-2 rounded-xl font-medium transition-all duration-300 ${
                categoryProducts.has_next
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
