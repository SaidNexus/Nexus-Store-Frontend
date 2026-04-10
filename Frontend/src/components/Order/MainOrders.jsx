import { useContext } from "react";
import { OrderContext } from "../Context/OrderContext";
import MyOrders from "./Myorders";
import MyordersEmpty from "./MyordersEmpty";
import { AuthContext } from "../Context/AuthContext";

export default function MainOrders() {
  const { myOrders, myOrdersFilter } = useContext(OrderContext);
  const { token } = useContext(AuthContext);

  return (
    <div className="bg-slate-100 pb-20 pt-20">
      {token ? (
        <>
          {myOrders?.total === 0 && !(myOrders?.orders.length > 0) ? (
            <MyordersEmpty />
          ) : (
            <MyOrders />
          )}
        </>
      ) : (
        <MyordersEmpty />
      )}
    </div>
  );
}
