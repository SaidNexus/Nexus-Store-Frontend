import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import { ArrowRight } from "lucide-react";
import { useContext, useState } from "react";
import api from "../Api/api";
import { useNavigate } from "react-router";
import { useAppSnackbar } from "../Snackbar/Snackbar";
import { CartContext } from "../Context/CartContext";
import { AuthContext } from "../Context/AuthContext";
import { OrderContext } from "../Context/OrderContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { showSnackbar } = useAppSnackbar();
  const { cart, setCart } = useContext(CartContext);
  const { userInfo, setUserInfo } = useContext(AuthContext);
  const { setMyOrders } = useContext(OrderContext);
  const [loadOrder, setLoadOrder] = useState(false);

  const handleOrder = async () => {
    setLoadOrder(true);
    try {
      const response = await api.post(`/orders/`, {
        shipping_address: userInfo.address,
        shipping_city: userInfo.city,
        shipping_country: userInfo.country,
        shipping_postal_code: userInfo.postal_code,
        phone: userInfo.phone,
        notes: "",
        payment_method: "cash_on_delivery",
      });
      let newOrder = response?.data?.data;
      setMyOrders((prev) => ({
        ...prev,
        orders: [...prev?.orders, newOrder],
      }));
      showSnackbar("Order submitted successfully", {
        variant: "success",
        autoHideDuration: 2000,
      });

      setCart([]);
      navigate(`/order/${response.data.data.id}`);

      try {
        await api.delete("/cart/clear");
      } catch (clearErr) {
        if (import.meta.env.DEV)
          console.error("Checkout cart clear error:", clearErr);
      }
    } catch (err) {
      if (import.meta.env.DEV) console.error("Order creation error:", err);
    } finally {
      setLoadOrder(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-24">
      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto lg:px-16  gap-8 px-2">
        {/* Left */}
        <div className="flex-[2] space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Finalize Your Order
            </h1>
            <p className="text-slate-500 text-sm">
              Enter your delivery details to complete your purchase.
            </p>
          </div>

          {/* Shipping */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
            <div className="p-5 border-b border-slate-100 flex items-center gap-2">
              <LocalShippingRoundedIcon className="text-blue-600" />
              <h2 className="text-lg font-semibold text-slate-800">
                Shipping Information
              </h2>
            </div>

            <div className="p-6 grid sm:grid-cols-2 gap-5">
              {[
                ["Full Name", "full_name"],
                ["City", "city"],
                ["Postal Code", "postal_code"],
              ].map(([label, key]) => (
                <div key={key} className="flex flex-col gap-1">
                  <label className="text-sm font-medium text-slate-700">
                    {label}
                  </label>
                  <input
                    value={userInfo[key] || ""}
                    onChange={(e) =>
                      setUserInfo({ ...userInfo, [key]: e.target.value })
                    }
                    className="input"
                  />
                </div>
              ))}

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <PhoneInput
                  value={userInfo?.phone}
                  country={userInfo?.country || "EG"}
                  onChange={(value) =>
                    setUserInfo({ ...userInfo, phone: value })
                  }
                  className="input"
                />
              </div>

              <div className="flex flex-col gap-1 sm:col-span-2">
                <label className="text-sm font-medium text-slate-700">
                  Address
                </label>
                <input
                  value={userInfo?.address || ""}
                  onChange={(e) =>
                    setUserInfo({ ...userInfo, address: e.target?.value })
                  }
                  className="input"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-slate-700">
                  Country
                </label>
                <select
                  value={userInfo?.country || "EG"}
                  onChange={(e) =>
                    setUserInfo({ ...userInfo, country: e.target?.value })
                  }
                  className="input"
                >
                  <option value="EG">Egypt</option>
                  <option value="SA">Saudi Arabia</option>
                  <option value="AE">UAE</option>
                  <option value="KW">Kuwait</option>
                  <option value="QA">Qatar</option>
                  <option value="IQ">Iraq</option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">
            <div className="p-5 border-b border-slate-100 flex items-center gap-2">
              <MonetizationOnIcon className="text-blue-600" />
              <h2 className="text-lg font-semibold text-slate-800">
                Payment Method
              </h2>
            </div>

            <div className="p-5 space-y-3">
              <div
                className="border border-blue-500 ring-1 ring-blue-100 
                rounded-xl p-4 flex gap-3 items-center bg-blue-50"
              >
                <MonetizationOnIcon className="text-blue-500" />
                <div>
                  <p className="font-semibold text-slate-800">
                    Cash on Delivery
                  </p>
                  <p className="text-slate-500 text-sm">
                    Pay when you receive your order
                  </p>
                </div>
              </div>
              <p className="text-slate-500 text-sm">
                Online payment is currently unavailable.
              </p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div
          className="flex-1 bg-white border border-slate-200
         rounded-2xl shadow-sm p-6 space-y-6 xl:mt-20 mb-10 xl:mb-0"
        >
          <h2 className="text-lg font-semibold border-b border-slate-100 pb-3">
            Order Summary
          </h2>

          {cart?.items?.map((item) => (
            <div key={item?.id} className="flex gap-4">
              <img
                src={item?.product_image}
                className="w-20 h-20 object-contain p-2 rounded-xl"
                alt=""
              />
              <div className="flex-1">
                <p className="font-semibold text-slate-800">
                  {item?.product_name}
                </p>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>Qty: {item?.quantity}</span>
                  <span className="font-semibold text-slate-800">
                    ${item?.subtotal?.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          <div className="border-t border-slate-100 pt-4 space-y-2">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">
                ${cart?.total_price?.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-slate-500 text-sm">
              <span>Shipping</span>
              <span>TBD</span>
            </div>
            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-blue-600">
                ${cart?.total_price?.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl flex gap-3">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <PriorityHighIcon className="text-white" sx={{ fontSize: 16 }} />
            </div>
            <p className="text-sm text-slate-700">
              Admin will contact you within 24 hours to confirm delivery.
            </p>
          </div>

          <button
            disabled={loadOrder}
            onClick={handleOrder}
            className={`w-full ${loadOrder ? "bg-slate-500" : "bg-slate-900 hover:bg-slate-800"}
             text-white py-3 rounded-xl 
            flex items-center justify-center gap-3 font-semibold
             transition`}
          >
            Submit Order <ArrowRight />
          </button>

          <p className="text-xs text-slate-500 text-center">
            By submitting, you agree to our
            <span className="underline text-slate-800 cursor-pointer">
              Terms of Service
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
