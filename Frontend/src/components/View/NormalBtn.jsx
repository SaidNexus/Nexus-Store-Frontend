import {  ShoppingCart } from "lucide-react";

export default function NormalBtn({handleAddCart,productView}) {
  return (
    <button
      onClick={() => {
        handleAddCart(productView);
      }}
      disabled={productView?.stock_quantity === 0}
      className={`text-white rounded-lg py-3 font-semibold
                  transition w-full bg-blue-500 flex items-center justify-center gap-2.5
                ${
                  productView?.stock_quantity === 0
                    ? "cursor-not-allowed bg-gray-200"
                    : "hover:cursor-pointer hover:bg-blue-600"
                }
                  `}
    >
      <ShoppingCart className=" w-5 h-5 " />
      <p>Add to cart</p>
    </button>
  );
}
