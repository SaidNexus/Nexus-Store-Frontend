import { useContext } from "react";
import CardSkeleton from "./CardSkeleton";
import ProductCard from "./ProductCard";
import SectionHeader from "./SectionHeader";
import HorizontalScroll from "./HorizontalScroll";
import { ProductContext } from "../Context/ProductContext";

export default function AllCategories({ item, id }) {
  const { isLoading } = useContext(ProductContext);

  const products = item?.products?.data?.products || [];

  if (!isLoading && products.length === 0) return null;

  return (
    <section className="py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <SectionHeader
          id={id}
          title={item.name}
          subtitle={`Check out the latest products in ${item.name}.`}
          action="View All"
        />

        <div className="mt-10">
          <HorizontalScroll>
            {isLoading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))
              : products?.map((product) => (
                  <ProductCard key={product.id} item={product} />
                ))}
          </HorizontalScroll>
        </div>
      </div>
    </section>
  );
}
