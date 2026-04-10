import { Search } from "lucide-react";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { OrderContext } from "../Context/OrderContext";
import MyOrdersSkeleton from "./MyordersSkeleton";

export default function MyOrders() {
  const [filteredOrdersUse, setFilteredOrdersUse] = useState([]);
  const navigate = useNavigate();
  const {
    handleCancel,
    myOrders,
    setMyOrdersPage,
    myOrdersFilter,
    setMyOrdersFilter,
    isLoadingOrders,
    setIsLoadingOrders,
    months,
    cancelOrderLoading,
  } = useContext(OrderContext);

  const filtersBtn = [
    "All Orders",
    "Pending",
    "Delivered",
    "Shipped",
    "Cancelled",
  ];

  useEffect(() => {
    const filteredOrders = myOrders?.orders?.filter((order) => {
      const matchStatus = !myOrdersFilter?.status
        ? true
        : order.status === myOrdersFilter.status;

      const matchSearch = !myOrdersFilter?.search
        ? true
        : order.order_number
            ?.toLowerCase()
            .includes(myOrdersFilter.search.toLowerCase());

      return matchStatus && matchSearch;
    });
    setFilteredOrdersUse(filteredOrders);
    setIsLoadingOrders(false);
  }, [myOrdersFilter, myOrders]);

  return (
    <div className="flex flex-col space-y-5 items-center max-w-7xl mx-auto  lg:px-16 min-h-screen px-3">
      {/* Filters + Search */}
      <div
        className="p-3 flex flex-col sm:flex-row gap-3 sm:justify-between 
        w-full max-w-7xl mx-auto mt-6 bg-white rounded shadow px-2"
      >
        <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
          {filtersBtn.map((label, i) => (
            <button
              key={i}
              onClick={() =>
                setMyOrdersFilter((p) => ({
                  ...p,
                  status: label === "All Orders" ? "" : label.toLowerCase(),
                }))
              }
              className={`${
                (label === "All Orders" && !myOrdersFilter?.status) ||
                myOrdersFilter?.status === label.toLowerCase()
                  ? "bg-blue-500 text-white"
                  : "bg-slate-200/60 text-slate-800"
              } py-1.5 px-3 text-sm font-semibold rounded-md hover:shadow`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            value={myOrdersFilter?.search}
            onChange={(e) =>
              setMyOrdersFilter((p) => ({ ...p, search: e.target.value }))
            }
            placeholder="Search order ID..."
            className="bg-slate-200/60 w-full py-1.5 pl-9 pr-3 rounded-md outline-none 
            focus:ring-2 focus:ring-blue-500"
            type="text"
          />
        </div>
      </div>

      {isLoadingOrders ? (
        Array(6)
          ?.fill(0)
          ?.map((_, i) => <MyOrdersSkeleton key={i} />)
      ) : (
        <>
          {/* Orders */}
          <div className="w-full max-w-7xl mx-auto space-y-4 px-2">
            {filteredOrdersUse?.map((item) => {
              const [y, m, d] = item.created_at.split(" ")[0].split("-");
              const monthName = months[Number(m) - 1];

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between 
              gap-4 p-4 rounded-2xl shadow bg-white"
                >
                  {/* Left */}
                  <div className="flex gap-3 items-center">
                    <img
                      className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-xl"
                      src={item.items[0]?.image_url}
                      alt=""
                    />
                    <div>
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <span
                          className={`capitalize px-2 py-0.5 rounded-full text-xs font-semibold
                      ${
                        item.status === "pending"
                          ? "text-yellow-700 bg-yellow-100"
                          : item.status === "cancelled"
                            ? "text-slate-700 bg-slate-200"
                            : item.status === "delivered"
                              ? "bg-green-100 text-green-600"
                              : item.status === "shipped"
                                ? "text-blue-700 bg-blue-100"
                                : ""
                      }`}
                        >
                          {item.status}
                        </span>

                        <FiberManualRecordIcon sx={{ width: 6, height: 6 }} />
                        <span>
                          {monthName} {d}, {y}
                        </span>
                      </div>
                      <h1 className="font-semibold text-lg">
                        Order #{item.order_number?.split("-").pop()}
                      </h1>
                    </div>
                  </div>

                  {/* Right */}
                  <div className="flex sm:flex-col justify-between items-start sm:items-end gap-2">
                    <h1 className="text-lg font-semibold text-slate-700">
                      ${item.total_amount}
                    </h1>
                    <div className="flex gap-2 flex-wrap">
                      {item.status === "pending" && (
                        <button
                          disabled={cancelOrderLoading}
                          onClick={() => handleCancel(item.id)}
                          className={`py-1.5 px-3 text-sm font-semibold rounded-md 
                          ${
                            cancelOrderLoading
                              ? "bg-slate-600 text-white "
                              : " bg-slate-200/60 text-slate-800 hover:shadow"
                          }`}
                        >
                          Cancel Order
                        </button>
                      )}
                      <button
                        onClick={() => navigate(`orderDetails/${item.id}`)}
                        className="py-1.5 px-3 text-sm font-semibold rounded-md 
                    bg-blue-500 text-white hover:shadow"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Pagination */}
      <div className="flex gap-4 my-8">
        <button
          disabled={!myOrders?.has_prev}
          onClick={() => setMyOrdersPage((p) => p - 1)}
          className={`px-4 py-2 rounded ${
            myOrders?.has_prev ? "bg-white shadow" : "bg-slate-300 text-white"
          }`}
        >
          Previous
        </button>
        <button
          disabled={!myOrders?.has_next}
          onClick={() => setMyOrdersPage((p) => p + 1)}
          className={`px-4 py-2 rounded ${
            myOrders?.has_next ? "bg-white shadow" : "bg-slate-300 text-white"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
