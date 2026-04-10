import { useContext } from "react";
import ProductCard from "./ProductCard";
import CardSkeleton from "./CardSkeleton";
import SectionHeader from "./SectionHeader";
import HorizontalScroll from "./HorizontalScroll";
import { ProductContext } from "../Context/ProductContext";

export default function NewArrivals() {
  const { isLoading, newProducts } = useContext(ProductContext);

  return (
    <section className="py-5">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <SectionHeader
          title="New Arrivals"
          subtitle="Check out the latest products added to our store."
          action="View All"
          navigateTitle="newArrivals"
        />

        <div className="mt-10">
          <HorizontalScroll>
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))
              : newProducts.map((item) => (
                  <ProductCard key={item.id} item={item} />
                ))}
          </HorizontalScroll>
        </div>
      </div>
    </section>
  );
}