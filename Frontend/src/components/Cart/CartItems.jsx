import { Trash2, DollarSign, Minus, Plus } from "lucide-react";
import { CartContext } from "../Context/CartContext";
import { useContext } from "react";
import CartItemsSkeleton from "./CartItemSkeleton";

export default function CartItems() {
  const {
    cart,
    handleDelete,
    upDateQtn,
    handleAddCart,
    isLoadingCart,
    fetchCart,
  } = useContext(CartContext);

  return (
    <>
      <div className="space-y-6 md:w-3/4">
        <h1 className="text-2xl font-bold text-slate-900">
          My Cart
          <span className="ml-2 text-slate-500 font-medium">
            ({cart?.items?.length} items)
          </span>
        </h1>
        {fetchCart ? (
          <CartItemsSkeleton />
        ) : (
          cart?.items?.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm 
            flex justify-between gap-6 hover:shadow-md transition"
            >
              {/* Left */}
              <div className="flex gap-5 flex-1">
                <img
                  className="h-28 w-28 object-contain rounded-xl p-2"
                  src={item.product_image || item.image_url}
                  alt={item.product_name || item.name}
                />
                <div className="flex flex-col justify-between">
                  <div className="space-y-1">
                    <h1 className="font-semibold text-lg text-slate-900">
                      {item.product_name || item.name}
                    </h1>
                    <p className="text-sm text-slate-500">{item.category}</p>
                    <p className="flex items-center text-slate-800 font-semibold">
                      <DollarSign className="w-4" />
                      {item.discount_price || item.product_price || item.price}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <button
                        onClick={() => upDateQtn(item)}
                        disabled={item.quantity === 1 || isLoadingCart}
                        className={`w-8 h-8 flex items-center justify-center
                        transition rounded-l-lg
                        ${
                          item.quantity === 1 || isLoadingCart
                            ? "bg-slate-300 cursor-not-allowed"
                            : "bg-sky-200 text-sky-900 border border-sky-300 hover:bg-sky-300 hover:cursor-pointer"
                        }
                          `}
                      >
                        <Minus className="w-4" />
                      </button>
                      <span className="w-10 text-center border-y border-slate-300 font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => handleAddCart(item)}
                        disabled={
                          item.quantity >= item.stock_quantit || isLoadingCart
                        }
                        className={`w-8 h-8 flex items-center justify-center
                        transition rounded-r-lg
                        ${
                          item.quantity >= item.stock_quantity || isLoadingCart
                            ? "bg-slate-300 cursor-not-allowed"
                            : "bg-sky-200 text-sky-900 border border-sky-300 hover:bg-sky-300 hover:bg-sky-300 hover:cursor-pointer"
                        }
                          `}
                      >
                        <Plus className="w-4" />
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-slate-800">
                      <span className="text-slate-500">Subtotal: </span>$
                      {item?.subtotal?.toFixed(2) ||
                        item?.price * item.quantity}
                    </p>
                  </div>
                </div>
              </div>
              {/* Remove */}
              <div className="flex items-center">
                <button
                  onClick={() => handleDelete(item)}
                  disabled={isLoadingCart}
                  className={`p-2 rounded-md ${isLoadingCart ? "text-slate-500" : "text-slate-400 hover:text-slate-800 hover:cursor-pointer"}
                       transition inline-flex`}
                  aria-label="Remove item"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
