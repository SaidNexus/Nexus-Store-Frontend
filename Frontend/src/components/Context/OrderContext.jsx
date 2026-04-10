import { createContext, useState, useEffect, useContext } from "react";
import api from "../Api/api";
import { useAppSnackbar } from "../Snackbar/Snackbar";
import { useNavigate } from "react-router";
import { AuthContext } from "./AuthContext";

export const OrderContext = createContext();

export function OrderProvider({ children }) {
  const { showSnackbar } = useAppSnackbar();
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [myOrders, setMyOrders] = useState({});
  const [orders, setOrders] = useState({});
  const [MyOrdersPage, setMyOrdersPage] = useState(1);
  const [AllOrdersPage, setAllOrdersPage] = useState(1);
  const [myOrdersFilter, setMyOrdersFilter] = useState({});
  const [adminOrdersFilter, setAdminOrdersFilter] = useState({});
  const [cancelOrderLoading, setCanelOrderLoading] = useState(false);
  const [isLoadingOrders, setIsLoadingOrders] = useState(true);
  const [AdminOrdersLoading, setAdminOrdersLoading] = useState(true);
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  useEffect(() => {
    setIsLoadingOrders(true);
    if (token) {
      const getMyOrders = async () => {
        try {
          const res = await api.get("/orders/my-orders", {
            params: {
              page: MyOrdersPage,
              page_size: 6,
            },
          });
          setMyOrders(res.data.data);
        } catch (err) {
          console.error("Failed to fetch orders", err);
        }
      };
      getMyOrders();
      setIsLoadingOrders(false);
    }
  }, [MyOrdersPage, token]);

  const resetFilters = () => {
    myOrdersFilter({
      search: "",
      status: "",
    });
  };

  useEffect(() => {
    setAdminOrdersLoading(true);
    if (token) {
      const getAllOrders = async () => {
        try {
          const response = await api.get("/orders/admin/all", {
            params: {
              page: AllOrdersPage,
              page_size: 8,
              status: adminOrdersFilter.status || null,
              search: adminOrdersFilter.search || null,
            },
          });
          setAdminOrdersLoading(false);
          setOrders(response.data.data);
        } catch (err) {
          if (import.meta.env.DEV) console.error("Stats fetch error:", err);
        }
      };
      getAllOrders();
    }
  }, [AllOrdersPage, adminOrdersFilter, token]);

  const handleCancel = async (id) => {
    setCanelOrderLoading(true);
    try {
      await api.post(`/orders/${id}/cancel`);
      setMyOrders((prev) => ({
        ...prev,
        orders: prev?.orders?.map((o) =>
          o.id === id ? { ...o, status: "cancelled" } : o,
        ),
      }));
      showSnackbar("order canceled successfully", { variant: "success" });
      navigate("/orders");
    } catch (err) {
      if (import.meta.env.DEV) console.error("Failed to cancel order", err);
    } finally {
      setCanelOrderLoading(false);
    }
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        myOrders,
        setMyOrders,
        setOrders,
        handleCancel,
        setMyOrdersPage,
        adminOrdersFilter,
        myOrdersFilter,
        setMyOrdersFilter,
        setAdminOrdersFilter,
        resetFilters,
        setAllOrdersPage,
        AllOrdersPage,
        isLoadingOrders,
        setIsLoadingOrders,
        months,
        AdminOrdersLoading,
        cancelOrderLoading,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
