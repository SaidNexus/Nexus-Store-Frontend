import { DollarSign } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";
import { AuthContext } from "../Context/AuthContext";

export default function CheckOutCart() {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);
  const { cart, isLoadingCart } = useContext(CartContext);
  const totalPrice =
    cart?.items?.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0) || 0;
  return (
    <div
      className="md:w-[30%] w-full p-6 space-y-6 bg-white 
      border border-slate-200 rounded-2xl shadow-sm h-fit mt-14"
    >
      <h1 className="text-xl font-bold text-slate-900">Order Summary</h1>

      <div className="flex justify-between text-slate-600">
        <p>Subtotal ({cart?.items?.length || 0} items)</p>
        <p className="font-semibold flex items-center text-slate-900">
          <DollarSign className="w-4" />
          {cart?.total_price || totalPrice}
        </p>
      </div>

      <div className="border-b border-slate-200 pb-4 flex justify-between gap-2.5  text-slate-600">
        <p>Shipping</p>
        <p className="text-sm text-nowrap flex items-center">
          Calculated at checkout
        </p>
      </div>

      <div className="flex justify-between font-bold text-slate-900 text-lg">
        <p>Total</p>
        <p className="flex items-center">
          <DollarSign className="w-4" />
          {cart?.total_price || totalPrice}
        </p>
      </div>

      <button
        onClick={() => {
          if (token) {
            navigate("/checkout");
          } else {
            navigate("/login");
          }
        }}
        disabled={isLoadingCart}
        className={`w-full ${isLoadingCart ? "bg-slate-500" : "bg-slate-900 hover:bg-slate-800 hover:cursor-pointer"}
           text-white font-semibold rounded-xl py-3 transition`}
      >
        Proceed to Checkout
      </button>

      <Link to="/">
        <button className="w-full text-sm hover:cursor-pointer text-slate-500 underline hover:text-slate-700 transition">
          Continue Shopping
        </button>
      </Link>
    </div>
  );
}
