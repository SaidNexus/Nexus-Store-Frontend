import { Ellipsis, Search } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import api from "../../Api/api";
import { useNavigate } from "react-router";
import { useAppSnackbar } from "../../Snackbar/Snackbar";
import OrderMobileTable from "./OrderMobileTable";
import { OrderContext } from "../../Context/OrderContext";
import ProductMobileSkeleton from "../Inventory/ProductMobileSkeleton";
import ProductTableSkeleton from "../Inventory/ProductTableSkeleton";

export default function Orders() {
  const { showSnackbar } = useAppSnackbar();
  const {
    orders,
    setOrders,
    setAllOrdersPage,
    AllOrdersPage,
    months,
    AdminOrdersLoading,
  } = useContext(OrderContext);
  const [currentOrders, setCurrentOrders] = useState(null);
  const [adminOrdersFilter, setAdminOrdersFilter] = useState({});
  const navigate = useNavigate();

  const handleDeleteOrder = async (id) => {
    try {
      await api.delete(`/orders/${id}`);

      showSnackbar("order deleted", {
        variant: "success",
        autoHideDuration: 2000,
      });
    } catch (err) {
      if (import.meta.env.DEV) console.error("Fetch orders error:", err);
    }
  };

  const handleStatus = async (status, item) => {
    try {
      await api.patch(`/orders/${item.id}/status`, { status });
      setOrders((prev) => ({
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === item.id ? { ...o, status } : o,
        ),
      }));
      showSnackbar("order status changed", {
        variant: "success",
        autoHideDuration: 2000,
      });
    } catch (err) {
      if (import.meta.env.DEV) console.error("Status update error:", err);
    }
  };

  useEffect(() => {
    if (!orders?.orders) return;

    let filtered = [...orders.orders];

    // 🔍 search
    if (adminOrdersFilter.search) {
      const search = adminOrdersFilter.search.toLowerCase();

      filtered = filtered.filter(
        (order) =>
          order.order_number.toLowerCase().includes(search) ||
          order.user_name.toLowerCase().includes(search),
      );
    }

    // 📦 status
    if (adminOrdersFilter.status) {
      filtered = filtered.filter(
        (order) => order.status === adminOrdersFilter.status,
      );
    }

    setCurrentOrders(filtered);
  }, [orders, adminOrdersFilter]);

  return (
    <div className="py-16 space-y-5">
      <div>
        <h1 className="md:text-3xl text-2xl font-semibold md:font-bold">
          Order Management
        </h1>
        <p className="text-slate-500">
          Manage and track your customer orders in real-time
        </p>
      </div>

      {/* Search & Filter */}
      <div className="shadow bg-white p-4 rounded-xl flex justify-between items-center">
        <div className="relative md:block hidden">
          <input
            value={adminOrdersFilter.search}
            onChange={(e) =>
              setAdminOrdersFilter({
                ...adminOrdersFilter,
                search: e.target.value,
              })
            }
            className="
              bg-slate-50 py-2 sm:w-xs md:w-sm xl:w-md
              rounded-md border border-slate-200
              outline-0 focus:ring focus:ring-blue-500
              pl-10
            "
            placeholder="Search by Order ID, customer name..."
            type="text"
          />
          <Search className="w-5 h-5 absolute top-1/2 -translate-y-1/2 left-3 text-slate-400" />
        </div>

        <div className="flex gap-4 pr-8">
          <select
            value={adminOrdersFilter.status}
            onChange={(e) => {
              setAdminOrdersFilter({
                ...adminOrdersFilter,
                status: e.target.value,
              });
              setAllOrdersPage(1);
            }}
            className="
              bg-slate-50 border border-slate-200 rounded-md md:w-30 xl:w-40 py-2
              outline-0 focus:ring focus:ring-blue-500
            "
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">cancelled</option>
          </select>

          <button
            onClick={() => {
              setAdminOrdersFilter({
                search: "",
                status: "",
              });
            }}
            className="
              font-semibold text-slate-700
              hover:cursor-pointer hover:text-slate-900 transition-all
            "
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow mt-10 hidden md:block ">
        {AdminOrdersLoading ? (
          <ProductTableSkeleton />
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="border-b border-slate-200 text-slate-600 text-sm">
              <tr>
                <th className="px-6 py-4 font-medium">ORDER ID</th>
                <th className="px-6 py-4 font-medium">CUSTOMER</th>
                <th className="px-6 py-4 font-medium">TOTAL</th>
                <th className="px-6 py-4 font-medium">PAYMENT</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
                <th className="px-6 py-4 font-medium">DATE</th>
                <th className="px-6 py-4 font-medium">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {currentOrders?.map((item) => {
                const [datePart] = item.created_at.split(" ");
                const [y, m, d] = datePart.split("-");
                const monthName = months[Number(m) - 1];
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50 transition border-slate-200"
                  >
                    <td className="px-6 py-4 font-bold text-blue-500">
                      #ORD-{item.order_number.split("-")[2]}
                    </td>
                    <td className="px-6 py-4">{item.user_name}</td>
                    <td className="px-6 py-4">${item.total_amount}</td>
                    <td className="px-6 py-4">{item.payment_method}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm capitalize font-semibold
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
                    </td>
                    <td className="px-6 py-4">
                      {monthName} {d}, {y}
                    </td>
                    <td className="px-6 py-4">
                      <div className="group inline-block relative">
                        <button className="p-2 rounded-lg hover:bg-slate-100 transition">
                          <Ellipsis className="w-5 h-5 text-slate-600" />
                        </button>
                        <div
                          className="
                      absolute right-0 top-10 w-44 bg-white
                      border border-slate-200 rounded-xl shadow-lg
                      opacity-0 invisible group-hover:opacity-100 group-hover:visible
                      transition-all z-50
                    "
                        >
                          <ul className="py-2 text-sm text-slate-700">
                            <li
                              hidden={item.status === "pending" ? true : false}
                              onClick={() => handleStatus("pending", item)}
                              className="px-4 py-2 hover:bg-slate-100 border-b border-slate-200 cursor-pointer"
                            >
                              Pending
                            </li>
                            <li
                              hidden={item.status === "shipped" ? true : false}
                              onClick={() => handleStatus("shipped", item)}
                              className="px-4 py-2 hover:bg-slate-100 border-b border-slate-200 cursor-pointer"
                            >
                              Shipped
                            </li>
                            <li
                              hidden={
                                item.status === "delivered" ? true : false
                              }
                              onClick={() => handleStatus("delivered", item)}
                              className="px-4 py-2 hover:bg-slate-100 border-b border-slate-200 cursor-pointe"
                            >
                              Delivered
                            </li>
                            <li
                              onClick={() =>
                                navigate(`/orders/orderDetails/${item.id}`)
                              }
                              className="px-4 py-2 hover:bg-slate-100 border-b border-slate-200 cursor-pointe"
                            >
                              Details
                            </li>
                            <li
                              onClick={() => handleDeleteOrder(item.id)}
                              className="px-4 py-2 hover:bg-red-50 cursor-pointer text-red-600"
                            >
                              Delete
                            </li>
                          </ul>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
              <tr>
                <td colSpan={7} className="px-6 py-4 bg-slate-50">
                  <div className=" flex justify-between">
                    <div className="flex space-x-1.5 text-slate-500 font-semibold">
                      <p>Showing</p>
                      <p>
                        {orders?.orders?.length +
                          (AllOrdersPage - 1) * orders?.page_size}
                      </p>
                      <p>of</p>
                      <p>{orders.total}</p>
                      <p>orders</p>
                    </div>

                    <div className="flex gap-3.5">
                      <button
                        onClick={() => {
                          if (orders.has_prev) {
                            setAllOrdersPage((pre) => pre - 1);
                          }
                        }}
                        className={`${
                          orders.has_prev
                            ? "bg-white hover:cursor-pointer shadow"
                            : "bg-slate-400 text-white"
                        } 
                      font-semibold border border-slate-200 rounded-xl py-1.5 px-3.5 `}
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => {
                          if (orders.has_next) {
                            setAllOrdersPage((pre) => pre + 1);
                          }
                        }}
                        className={`${
                          orders.has_next
                            ? "bg-white hover:cursor-pointer shadow border border-slate-200"
                            : "bg-slate-400  text-white"
                        }  
                     rounded-xl py-1.5 px-3.5 `}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
      <div className="md:hidden block ">
        {AdminOrdersLoading ? (
          <ProductMobileSkeleton />
        ) : (
          <OrderMobileTable
            orders={orders}
            setAllOrdersPage={setAllOrdersPage}
            AllOrdersPage={AllOrdersPage}
            handleDeleteOrder={handleDeleteOrder}
            handleStatus={handleStatus}
          />
        )}
      </div>
    </div>
  );
}
