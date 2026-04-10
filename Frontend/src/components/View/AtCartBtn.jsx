import { Plus, Trash2, Minus } from "lucide-react";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

export default function AtCartBtn({ handleAddCart, productView }) {
  const { cart, handleDelete, upDateQtn } = useContext(CartContext);
  const item = cart?.items?.find(
    (el) => el?.product_id === productView?.id || el?.id === productView?.id,
  );
  return (
    <button
      disabled={productView?.stock_quantity === 0}
      className={`text-white rounded-lg py-3 font-semibold transition w-full bg-blue-500 flex items-center justify-between px-8 gap-2.5`}
    >
      <Plus
        onClick={() => {
          handleAddCart(productView);
        }}
        className=" w-5 h-5 hover:cursor-pointer hover:opacity-70 transition-all "
      />

      <p>{item?.quantity}</p>
      {item?.quantity === 1 ? (
        <Trash2
          onClick={() => handleDelete(item)}
          className=" w-5 h-5 hover:cursor-pointer hover:opacity-70 transition-all "
        />
      ) : (
        <Minus
          onClick={() => {
            upDateQtn(item);
          }}
          className=" w-5 h-5 hover:cursor-pointer hover:opacity-70 transition-all "
        />
      )}
    </button>
  );
}
