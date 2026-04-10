import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router";
import api from "../Api/api";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import LocalAtmIcon from "@mui/icons-material/LocalAtm";
import { useNavigate } from "react-router";
import { OrderContext } from "../Context/OrderContext";
import OrderDetailsSkeleton from "./OrderDetailsSkeleton";

export default function OrderDetails() {
  const navigate = useNavigate();
  const { handleCancel, months, cancelOrderLoading } = useContext(OrderContext);
  const [orderDetails, setOrderDetails] = useState({});
  const [orderDetailsLoading, setOrderDetailsLoading] = useState(true);
  const { id } = useParams();
  const date = orderDetails?.created_at;
  const [datePart] = date ? date.split(" ") : [];
  const [y, m, d] = datePart ? datePart.split("-") : [];

  useEffect(() => {
    setOrderDetailsLoading(true);
    const getOrderById = async () => {
      try {
        const res = await api.get(`/orders/${id}`);
        setOrderDetails(res.data.data);
      } catch (err) {
        if (import.meta.env.DEV)
          console.error("Order details fetch error:", err);
      } finally {
        setOrderDetailsLoading(false);
      }
    };
    getOrderById();
  }, [id]);

  if (orderDetailsLoading) {
    return <OrderDetailsSkeleton />;
  }

  return (
    <div className="min-h-screen py-25 max-w-7xl mx-auto px-6 lg:px-16">
      <div className=" shadow rounded-2xl sm:top-10 relative bg-white">
        {/* Breadcrumb */}
        <div className="px-4 sm:px-8 pt-6 sm:pt-8 flex flex-wrap gap-2">
          <p className="text-slate-500 font-semibold">Home</p>
          <p className="text-slate-500 font-semibold">/</p>
          <p className="text-slate-500 font-semibold">Orders</p>
          <p className="text-slate-500 font-semibold">/</p>
          <p className="text-slate-800 font-semibold">Details</p>
        </div>

        {/* Header with full-width border */}
        <div className="border-b border-slate-300">
          <div className="p-4 sm:p-8 space-y-3">
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
              ORD-{orderDetails?.order_number?.split("-").pop()}
            </h1>

            <div className="flex space-x-3.5 items-center">
              <p
                className={`
                  ${
                    orderDetails.status === "pending"
                      ? "text-yellow-700 bg-yellow-100"
                      : orderDetails.status === "cancelled"
                        ? "text-slate-700 bg-slate-200"
                        : orderDetails.status === "delivered"
                          ? "bg-green-100 text-green-600"
                          : orderDetails.status === "shipped"
                            ? "text-blue-700 bg-blue-100"
                            : ""
                  } px-3 font-semibold rounded-full`}
              >
                {orderDetails.status}
              </p>

              <p className="text-sm font-medium text-slate-500">
                Placed on {months[m - 1]} {d}, {y}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row border-b border-slate-300">
          <div className="p-8 flex-1 space-y-5 border-r border-slate-200">
            <div className="flex items-center gap-2">
              <LocalShippingIcon className="text-blue-500" />
              <h1 className="text-xl font-bold text-slate-800">
                Shipping Information
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  RECIPIENT
                </p>
                <h1 className="text-lg font-semibold text-slate-900">
                  {orderDetails.user_name}
                </h1>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500">PHONE</p>
                <h1 className="text-lg font-semibold text-slate-900">
                  {orderDetails.phone}
                </h1>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500">ADDRESS</p>
              <h1 className="text-lg font-semibold text-slate-900 leading-snug">
                {orderDetails.shipping_address}
              </h1>
            </div>
          </div>

          <div className="p-8 flex-1 space-y-5 sm:border-r border-slate-200">
            <div className="flex items-center gap-2">
              <LocalAtmIcon className="text-blue-500" />
              <h1 className="text-xl font-bold text-slate-800">
                Payment Information
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold text-slate-500">METHOD</p>
                <h1 className="text-lg font-semibold text-slate-900">
                  Cash on Delivery
                </h1>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500">STATUS</p>
                <h1 className="text-lg font-semibold text-slate-900">
                  {orderDetails.is_paid ? "Paid" : "Not Paid"}
                </h1>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500">
                BILLING ADDRESS
              </p>
              <h1 className="text-lg font-semibold text-slate-900 leading-snug">
                Same as shipping address
              </h1>
            </div>
          </div>
        </div>
        <div className="p-8">
          <h1 className="text-xl font-bold text-slate-800 mb-4">Order Items</h1>

          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <table className="w-full min-w-[500px] border-collapse">
              <thead>
                <tr className="text-left text-sm text-slate-600 ">
                  <th className="py-3 px-4 font-semibold">Product</th>
                  <th className="py-3 px-4 font-semibold">Quantity</th>
                  <th className="py-3 px-4 font-semibold">Unit Price</th>
                  <th className="py-3 px-4 font-semibold">Subtotal</th>
                </tr>
              </thead>

              <tbody>
                {orderDetails.items?.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-200
                     hover:bg-slate-50 transition"
                  >
                    <td className="py-4 px-4 flex items-center gap-3">
                      <img
                        src={item.product_image}
                        className="w-14 h-14 object-contain"
                        alt={item.product_name}
                      />
                      <span className="font-semibold text-slate-800">
                        {item.product_name}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-medium text-slate-700">
                      {item.quantity}
                    </td>

                    <td className="py-4 px-4 font-medium text-slate-700">
                      ${item.price}
                    </td>

                    <td className="py-4 px-4 font-bold text-slate-900">
                      ${item.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="w-full mt-10 px-2 sm:px-0">
            <div className="w-full sm:w-[400px] sm:ml-auto">
              <div className="flex justify-between border-b pb-3 border-slate-300">
                <p className="text-slate-500 font-semibold ">Subtotal</p>
                <p className="text-slate-800 font-semibold text-lg">
                  ${orderDetails.total_amount}
                </p>
              </div>
              <div className="mt-3.5 flex justify-between">
                <h1 className="text-2xl font-bold text-slate-800">
                  GRAND TOAL
                </h1>
                <p className="text-2xl font-bold text-blue-500">
                  ${orderDetails.total_amount}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row mt-6 gap-3">
                <button
                  hidden={orderDetails.status === "pending" ? false : true}
                  disabled={cancelOrderLoading}
                  onClick={() => handleCancel(id)}
                  className={`bg-slate-200/40 flex-1 font-semibold 
                  ${
                    cancelOrderLoading
                      ? "bg-slate-600"
                      : "border border-slate-400 hover:cursor-pointer hover:bg-slate-200 text-slate-800"
                  }
                  transition-all shadow-md px-6 py-2.5 rounded-xl `}
                >
                  Cancel Order
                </button>
                <button
                  onClick={() => navigate("/orders")}
                  className="bg-blue-500 flex-1 font-semibold shadow-md hover:cursor-pointer hover:bg-blue-600 transition-all  px-6 py-2.5 rounded-xl text-white"
                >
                  View My Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
