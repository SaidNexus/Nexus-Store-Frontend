import Hero from "./Hero";
import NewArrivals from "./NewArrivals";
import ShopByCategory from "./ShopByCategory";
import BestDeals from "./BestDeals";
import { useContext } from "react";
import AllCategories from "./AllCategories";
import { ProductContext } from "../Context/ProductContext";

export default function MainHome() {
  const { categoriesWithProducts } = useContext(ProductContext);

  return (
    <div className="bg-white pb-30">
      <Hero />
      <NewArrivals />
      <ShopByCategory categoriesWithProducts={categoriesWithProducts} />
      <BestDeals />
      {categoriesWithProducts
        .filter((item) => item?.products?.data?.products?.length > 0)
        .map((item) => (
          <AllCategories key={item.id} item={item} id={item.id} />
        ))}
    </div>
  );
}
