import { Plus, Trash2, Minus } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

export default function AtCartBtnCard({ handleAddCart, item, isLoadingCart }) {
  const { handleDelete, upDateQtn } = useContext(CartContext);

  return (
    <div>
      <button
        disabled={item.stock_quantity === 0 || isLoadingCart}
        className={`
            mt-4 w-full py-2.5 flex justify-between rounded px-2
            ${
              item?.stock_quantity === 0
                ? "bg-gray-500"
                : "bg-blue-500 hover:bg-blue-600"
            }
            text-white font-semibold transition-all duration-300
                `}
      >
        <Plus
          onClick={(e) => {
            e.stopPropagation();
            handleAddCart(item);
          }}
          className=" w-5 h-5 hover:cursor-pointer hover:opacity-70 transition-all "
        />
        {item?.quantity}
        {item?.quantity === 1 ? (
          <Trash2
            className=" w-5 h-5 hover:cursor-pointer hover:opacity-70 transition-all "
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(item);
            }}
          />
        ) : (
          <Minus
            className=" w-5 h-5 hover:cursor-pointer hover:opacity-70 transition-all "
            onClick={(e) => {
              e.stopPropagation();
              upDateQtn(item);
            }}
          />
        )}
      </button>
    </div>
  );
}
