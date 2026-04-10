import { Ellipsis } from "lucide-react";
import { useContext, useState } from "react";
import { ProductContext } from "../../Context/ProductContext";
import { AuthContext } from "../../Context/AuthContext";
import { useNavigate } from "react-router";
import DeleteDialog from "./DeleteDialog";

export default function ProductTable() {
  const {
    setProducts,
    products,
    setPage,
    setProductsLoading,
    productsLoading,
  } = useContext(ProductContext);
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState({});
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow mt-10 ">
      <table className="w-full text-left border-collapse">
        {/* ===== Table Head ===== */}
        <thead className="border-b border-slate-200 text-slate-600 text-sm">
          <tr>
            <th className="px-6 py-4 font-medium">Product</th>
            <th className="px-6 py-4 font-medium">Category</th>
            <th className="px-6 py-4 font-medium">Price</th>
            <th className="px-6 py-4 font-medium">State</th>
            <th className="px-6 py-4 font-medium">Stock</th>
            <th className="px-6 py-4 font-medium">Price AD</th>
            <th className="px-6 py-4 font-medium">Action</th>
          </tr>
        </thead>

        {/* ===== Table Body ===== */}
        <tbody className="divide-y">
          {/* Row */}
          {products?.products?.map((item) => (
            <tr
              key={item.id}
              className="hover:bg-slate-50 transition border-slate-200"
            >
              {/* Product (Image + Name) */}
              <td className="px-6 py-4">
                <div className="flex items-center object-contain gap-3">
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt="product"
                      className="w-12 h-12 object-contain "
                    />
                  ) : (
                    ""
                  )}
                  <div>
                    <p className="font-medium text-slate-800">{item.name}</p>
                    <p className="text-sm text-slate-500">SKU: {item.sku}</p>
                  </div>
                </div>
              </td>

              {/* Category */}
              <td className="px-6 py-4 text-slate-700">{item.category_id}</td>

              {/* Price */}
              <td className="px-6 py-4 font-medium">${item.price}</td>

              {/* State */}
              <td className="px-6 py-4">
                <span
                  className={`px-3 py-1 text-xs rounded-full ${
                    item.is_active
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {item.is_active ? "Active" : "Inactive"}
                </span>
              </td>

              {/* Stock */}
              <td className="px-6 py-4">
                <span className="font-medium">{item.stock_quantity}</span>
              </td>

              {/* Discount */}
              <td className="px-6 py-4  font-medium">
                ${item.discount_price ? item.discount_price : item.price}
              </td>
              <td className="px-6 py-4 relative">
                <div className="group inline-block relative">
                  {/* 3 dots */}
                  <button className="p-2 rounded-lg hover:bg-slate-100 transition">
                    <Ellipsis className="w-5 h-5 text-slate-600" />
                  </button>

                  {/* Dropdown menu */}
                  <div
                    className="
                      absolute right-0 top-10 w-44 bg-white
                      border border-slate-200 rounded-xl shadow-lg opacity-0 invisible
                      group-hover:opacity-100 group-hover:visible transition-all z-50
                      "
                  >
                    <ul className="py-2 text-sm text-slate-700">
                      <li
                        onClick={() => navigate(`${item.id}/update`)}
                        className="px-4 py-2 hover:bg-slate-100 cursor-pointer"
                      >
                        Edit
                      </li>

                      {/* Active / Inactive */}
                      {item.is_active ? (
                        <li className="px-4 py-2 hover:bg-slate-100 cursor-pointer text-orange-600">
                          Deactivate
                        </li>
                      ) : (
                        <li className="px-4 py-2 hover:bg-slate-100 cursor-pointer text-green-600">
                          Activate
                        </li>
                      )}

                      <div className="my-1 h-px bg-slate-200" />

                      <li
                        onClick={() => {
                          setOpen(true);
                          setItem(item);
                        }}
                        className="px-4 py-2 hover:bg-red-50 cursor-pointer text-red-600"
                      >
                        Delete
                      </li>
                    </ul>
                  </div>
                </div>
              </td>
            </tr>
          ))}
          <tr>
            <td colSpan={7} className="px-6 py-4 bg-slate-50">
              <div className=" flex justify-between">
                <div className="flex space-x-1.5 text-slate-500 font-semibold">
                  <p>Showing</p>
                  <p>{products?.products?.length + 8 * (products?.page - 1)}</p>
                  <p>of</p>
                  <p>{products?.total}</p>
                  <p>products</p>
                </div>

                <div className="flex gap-3.5">
                  <button
                    disabled={productsLoading}
                    onClick={() => {
                      if (products?.has_prev) {
                        setProductsLoading(true);
                        setPage((prev) => prev - 1);
                      }
                    }}
                    className={`${
                      products?.has_prev && !productsLoading
                        ? "bg-white hover:cursor-pointer shadow"
                        : "bg-slate-400 text-white"
                    } 
                      font-semibold border border-slate-200 rounded-xl py-1.5 px-3.5 `}
                  >
                    Previous
                  </button>
                  <button
                    disabled={productsLoading}
                    onClick={() => {
                      if (products?.has_next) {
                        setProductsLoading(true);
                        setPage((prev) => prev + 1);
                      }
                    }}
                    className={`${
                      products?.has_next && !productsLoading
                        ? "bg-white hover:cursor-pointer shadow border border-slate-200"
                        : "bg-slate-400  text-white"
                    }  
                     rounded-xl py-1.5 px-3.5 `}
                  >
                    Next
                  </button>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <DeleteDialog
        setPage={setPage}
        setOpen={setOpen}
        setProducts={setProducts}
        open={open}
        item={item}
        products={products}
      />
    </div>
  );
}
