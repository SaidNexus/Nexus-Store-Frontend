import { useParams } from "react-router-dom";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import VerifiedIcon from "@mui/icons-material/Verified";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../Api/api";

export default function Order() {
  const [orderDetails, setOrderDetails] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();
  useEffect(() => {
    const getOrder = async () => {
      try {
        const response = await api.get(`/orders/${id}`);
        setOrderDetails(response.data.data);
        if (import.meta.env.DEV) console.log(response.data.data);

      } catch (err) {
        if (import.meta.env.DEV)
          console.error("Order context fetch error:", err);
      }
    };
    getOrder();
  }, [id]);

  return (
    <div className="bg-slate-100 min-h-screen flex items-center py-24 justify-center px-4 ">
      <div className="w-full max-w-xl bg-white shadow-xl rounded-2xl">
        <div className="w-[90%] mx-auto py-10 space-y-6">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircleIcon
                sx={{ width: 40, height: 40 }}
                className="text-green-500"
              />
            </div>
          </div>

          {/* Title */}
          <div className="text-center space-y-3">
            <h1 className="text-2xl sm:text-3xl font-semibold">
              Your order has been sent successfully!
            </h1>
            <p className="text-slate-500 text-base sm:text-lg max-w-md mx-auto">
              Our team will review your order and contact you soon via phone or
              email for verification.
            </p>
          </div>

          {/* Order Info */}
          <div className="bg-slate-100 rounded-xl p-5 flex flex-col sm:flex-row justify-between gap-4">
            <div className="text-center flex-1">
              <p className="font-semibold text-slate-500">ORDER NUMBER</p>
              <h1 className="text-lg font-semibold text-blue-500">
                #ORD-{orderDetails?.order_number?.split("-").pop()}
              </h1>
            </div>
            <div className="text-center flex-1">
              <p className="text-slate-500 font-semibold">ORDER STATUS</p>
              <div className="flex items-center justify-center gap-1 font-medium">
                <FiberManualRecordIcon
                  className={`
                    ${
                      orderDetails.status === "pending"
                        ? "text-yellow-500 "
                        : orderDetails.status === "cancelled"
                          ? "text-slate-700 "
                          : orderDetails.status === "delivered"
                            ? " text-green-700 "
                            : orderDetails.status === "shipped"
                              ? "text-blue-700 "
                              : ""
                    }`}
                  sx={{ width: 12, height: 12 }}
                />
                <span
                  className={`${
                    orderDetails.status === "pending"
                      ? "text-slate-500"
                      : orderDetails.status === "cancelled"
                        ? "text-slate-700 "
                        : orderDetails.status === "delivered"
                          ? "text-green-700 "
                          : orderDetails.status === "shipped"
                            ? "text-blue-500 "
                            : ""
                  }`}
                >
                  {orderDetails.status}
                </span>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-6">
            <h1 className="text-center text-lg font-semibold text-slate-500">
              WHAT HAPPENS NEXT?
            </h1>

            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <VerifiedIcon className="text-blue-500" />
                <div
                  className={`w-[2px] h-10 
                  ${
                    orderDetails.status === "pending"
                      ? "bg-blue-500"
                      : orderDetails.status === "shipped"
                        ? "bg-blue-500"
                        : orderDetails.status === "delivered"
                          ? "bg-blue-500"
                          : "bg-slate-500"
                  } mt-1`}
                ></div>
              </div>
              <div>
                <h1 className="font-semibold">Verification Call</h1>
                <p className="text-slate-500 text-sm sm:text-base">
                  Our agent will call you within 24 hours to confirm your
                  address.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <LocalShippingIcon
                  className={`
                ${
                  orderDetails.status === "shipped"
                    ? "text-blue-500"
                    : orderDetails.status === "delivered"
                      ? "text-blue-500"
                      : "text-slate-500"
                }`}
                />
                <div
                  className={`w-[2px]
                   ${
                     orderDetails.status === "shipped"
                       ? "bg-blue-500"
                       : orderDetails.status === "delivered"
                         ? "bg-blue-500"
                         : "bg-slate-500"
                   }
                   h-10 mt-1`}
                ></div>
              </div>
              <div>
                <h1
                  className={`font-semibold 
                  ${
                    orderDetails.status === "shipped"
                      ? "text-slate-900"
                      : orderDetails.status === "delivered"
                        ? "text-slate-900"
                        : "text-slate-500"
                  }`}
                >
                  Shipping
                </h1>
                <p className="text-slate-500 text-sm sm:text-base">
                  Once verified, your package will be dispatched.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="flex flex-col items-center">
                <LocalAtmIcon
                  className={`
                  ${
                    orderDetails.status === "delivered"
                      ? "text-blue-500"
                      : "text-slate-500"
                  }`}
                />
              </div>
              <div>
                <h1
                  className={`font-semibold ${
                    orderDetails.status === "delivered"
                      ? "text-slate-900"
                      : "text-slate-500"
                  }`}
                >
                  Cash on Delivery
                </h1>
                <p className="text-slate-500 text-sm sm:text-base">
                  Pay the delivery partner when you receive your order.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              className="flex-1 py-3 bg-blue-500 text-white 
              text-xl font-semibold rounded-xl
              hover:bg-blue-600 hover:cursor-pointer transition-all"
              onClick={() => navigate("/orders")}
            >
              View My Orders
            </button>
            <button
              className="flex-1 py-3 bg-slate-100
             text-slate-800 text-xl font-semibold rounded-xl
             hover:bg-slate-200 hover:cursor-pointer transition-all"
              onClick={() => {
                navigate("/");
              }}
            >
              Go to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
