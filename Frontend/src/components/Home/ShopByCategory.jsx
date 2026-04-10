import { useContext } from "react";
import CategoriesCardSkeleton from "./CategoriesCardSkeleton";
import SectionHeader from "./SectionHeader";
import HorizontalScroll from "./HorizontalScroll";
import { ProductContext } from "../Context/ProductContext";
import { useNavigate } from "react-router";

export default function ShopByCategory({ categoriesWithProducts }) {
  const { shopByCategoriesLoading } = useContext(ProductContext);
  const navigate = useNavigate();

  return (
    <section className="py-10 md:py-12 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <SectionHeader
          title="Shop by Category"
          subtitle="Explore categories and find what you need."
        />

        <div className="mt-10">
          <HorizontalScroll>
            {shopByCategoriesLoading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <CategoriesCardSkeleton key={i} />
                ))
              : categoriesWithProducts
                  .filter(
                    (item) => (item?.products?.data?.products?.length || 0) > 0,
                  )
                  .map((item) => {
                    const productCount =
                      item?.products?.data?.products?.length || 0;

                    return (
                      <div
                        key={item.id}
                        onClick={() =>
                          navigate(`/categories/${item.name}/${item.id}`)
                        }
                        className="flex-shrink-0 w-[180px] bg-white rounded-2xl p-6 mt-4
                        flex flex-col items-center justify-center text-center
                        border border-slate-100 shadow-sm transition-all duration-300
                        cursor-pointer"
                      >
                        <div className="w-16 h-16 flex items-center justify-center mb-4">
                          <img
                            className="w-full h-full object-contain"
                            src={item.image_url}
                            alt={item.name}
                          />
                        </div>

                        <p className="text-sm font-semibold text-slate-700">
                          {item.name}
                        </p>

                        <p className="text-xs text-slate-400 mt-1">
                          {productCount} product
                          {productCount !== 1 ? "s" : ""}
                        </p>
                      </div>
                    );
                  })}
          </HorizontalScroll>
        </div>
      </div>
    </section>
  );
}
