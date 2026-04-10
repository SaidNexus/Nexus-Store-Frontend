import { useContext } from "react";
import { ProductContext } from "../../Context/ProductContext";
import { useNavigate } from "react-router";
import api from "../../Api/api";

export default function ProductMobileTable() {
  const { products, setProducts, setPage } = useContext(ProductContext);
  const navigate = useNavigate();

  const handleDeleteProduct = async (item) => {
    try {
      await api.delete(`/products/${item.id}`);

      setProducts((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== item.id),
        total: prev.total - 1,
      }));
    } catch (err) {
      if (import.meta.env.DEV) console.error("Fetch products error:", err);
    }
  };

  return (
    <div className="px-4 py-4 bg-slate-50 min-h-screen ">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-[17px] font-bold text-slate-800">Products</h1>
        <span className="text-[12px] font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
          {products?.products?.length} of {products?.total}
        </span>
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {products?.products?.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[20px] border border-slate-100 overflow-hidden"
          >
            {/* Top */}
            <div className="flex items-center gap-3 px-4 pt-4 pb-3">
              <div className="w-[52px] h-[52px] rounded-[14px] bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden flex-shrink-0">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <span className="text-slate-300 text-xl">📦</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[15px] font-semibold text-slate-800 truncate">
                  {item.name}
                </p>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.4px] mt-0.5">
                  SKU: {item.sku}
                </p>
              </div>
            </div>

            <div className="h-px bg-slate-100 mx-4" />

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-x-2 gap-y-3 px-4 py-3">
              {[
                { label: "Category", val: item.category_id },
                { label: "Stock", val: `${item.stock_quantity} units` },
              ].map(({ label, val }) => (
                <div key={label}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-slate-400">
                    {label}
                  </p>
                  <p className="text-[14px] font-medium text-slate-700 mt-0.5">
                    {val}
                  </p>
                </div>
              ))}

              {/* Status Badge */}
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-slate-400">
                  Status
                </p>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full mt-0.5 ${
                    item.is_active
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${item.is_active ? "bg-green-600" : "bg-red-600"}`}
                  />
                  {item.is_active ? "Active" : "Inactive"}
                </span>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-slate-400">
                  Discount
                </p>
                <p className="text-[14px] font-medium text-slate-700 mt-0.5">
                  {item.discount_price ? `$${item.discount_price}` : "—"}
                </p>
              </div>
            </div>

            <div className="h-px bg-slate-100 mx-4" />

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-slate-400">
                  Price
                </p>
                <p className="text-[20px] font-bold text-slate-800 leading-none mt-0.5">
                  ${item.price}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`${item.id}/update`)}
                  className="px-4 py-1.5 text-[13px] font-semibold rounded-xl border border-slate-200 text-slate-700"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteProduct(item)}
                  className="px-4 py-1.5 text-[13px] font-semibold rounded-xl bg-red-50 border border-red-200 text-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-5 px-1">
        <p className="text-[12px] font-medium text-slate-400">
          Showing {products?.products?.length} of {products?.total} products
        </p>
        <div className="flex gap-2">
          {[
            {
              dir: "prev",
              onClick: () => products?.has_prev && setPage((p) => p - 1),
              icon: "‹",
            },
            {
              dir: "next",
              onClick: () => products?.has_next && setPage((p) => p + 1),
              icon: "›",
            },
          ].map(({ dir, onClick, icon }) => (
            <button
              key={dir}
              onClick={onClick}
              className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-lg font-medium text-slate-600"
            >
              {icon}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
