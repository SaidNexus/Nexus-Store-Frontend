import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import ProductTable from "./ProductTable";
import { ProductContext } from "../../Context/ProductContext";
import ProductMobileTable from "./ProductMobileTable";
import ProductTableSkeleton from "./ProductTableSkeleton";
import ProductMobileSkeleton from "./ProductMobileSkeleton";

export default function Products() {
  const { categories, setSearch, search, productsLoading } =
    useContext(ProductContext);
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate("/admin/products/new");
  };
  return (
    <div className="sm:p-6 my-16">
      {/* Add New Product */}
      <div
        className="w-full flex mb-12 sm:flex-row flex-col sm:gap-0 gap-2.5
       bg-white justify-between items-center p-4 shadow rounded-xl"
      >
        <h1 className="text-2xl font-bold">Products</h1>
        <button
          onClick={handleNavigate}
          className="flex space-x-2.5 text-nowrap
           text-white bg-gradient-to-r from-blue-400 to-purple-600 
          py-2 px-2.5 rounded-xl font-semibold shadow transition-all hover:cursor-pointer "
        >
          <Plus />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Products Filter */}
      <div className="flex space-x-8 sm:justify-start justify-center">
        <div>
          <select
            value={search ?? ""}
            onChange={(e) =>
              setSearch(e.target.value === "" ? null : Number(e.target.value))
            }
            className="border border-slate-300 py-2.5 pl-2.5 sm:pr-20
             rounded-xl bg-white shadow outline-transparent"
          >
            <option value="">All Categories</option>
            {categories?.category_names?.map((item) => (
              <option key={item?.id} value={item?.id}>
                {item?.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Table*/}
      <div className="hidden md:block">
        {productsLoading ? <ProductTableSkeleton /> : <ProductTable />}
      </div>
      <div className="block md:hidden">
        {productsLoading ? <ProductMobileSkeleton /> : <ProductMobileTable />}
      </div>
      {/*===Product Table===*/}
    </div>
  );
}
