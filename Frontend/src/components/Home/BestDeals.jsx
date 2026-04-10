import { useContext } from "react";
import ProductCard from "./ProductCard";
import CardSkeleton from "./CardSkeleton";
import SectionHeader from "./SectionHeader";
import HorizontalScroll from "./HorizontalScroll";
import { ProductContext } from "../Context/ProductContext";

export default function BestDeals() {
  const { isLoading, bestDealsProducts } = useContext(ProductContext);

  if (!isLoading && bestDealsProducts.length === 0) return null;

  return (
    <section className="py-10 md:py-12 bg-gradient-to-b from-amber-50/80 via-orange-50/60 to-rose-50/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <SectionHeader
          title="Best Deals"
          subtitle="Don't miss today's hottest deals — they won't last long."
          action="View All"
          navigateTitle="bestDeals"
        />

        <div className="mt-10">
          <HorizontalScroll>
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))
              : bestDealsProducts.map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
          </HorizontalScroll>
        </div>
      </div>
    </section>
  );
}