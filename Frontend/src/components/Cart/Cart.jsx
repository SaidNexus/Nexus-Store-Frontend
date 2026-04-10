import CartItems from "./CartItems";
import CheckOutCart from "./CheckOutCart";
import EmptyCart from "./EmptyCart";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

export default function Cart() {
  const { cart } = useContext(CartContext);
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-16 min-h-screen   pb-20">
      <div className="flex md:flex-row flex-col gap-8 w-full pt-24 ">
        {cart?.items?.length > 0 ? (
          <>
            <CartItems />
            <CheckOutCart />
          </>
        ) : (
          <div className="w-full flex justify-center">
            <EmptyCart />
          </div>
        )}
      </div>
    </div>
  );
}
