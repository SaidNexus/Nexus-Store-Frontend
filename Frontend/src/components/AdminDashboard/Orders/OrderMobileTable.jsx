import { useNavigate } from "react-router";

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const statusStyles = {
  pending:   { wrap: "bg-[#FAEEDA] text-[#854F0B]",   dot: "bg-[#854F0B]" },
  shipped:   { wrap: "bg-[#E6F1FB] text-[#185FA5]",   dot: "bg-[#185FA5]" },
  delivered: { wrap: "bg-[#EAF3DE] text-[#3B6D11]",   dot: "bg-[#3B6D11]" },
  cancelled: { wrap: "bg-[#F1EFE8] text-[#5F5E5A]",   dot: "bg-[#5F5E5A]" },
};

export default function OrderMobileTable({ handleStatus, handleDeleteOrder , orders, setAllOrdersPage, AllOrdersPage }) {
  const navigate = useNavigate();

  return (
    <div className="px-4 py-4 bg-slate-50 min-h-screen">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-[17px] font-bold text-slate-800">Orders</h1>
        <span className="text-[12px] font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
          {orders?.orders?.length + (AllOrdersPage - 1) * orders?.page_size} of {orders?.total}
        </span>
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {orders?.orders?.map((item) => {
          const [datePart] = item.created_at.split(" ");
          const [y, m, d] = datePart.split("-");
          const monthName = months[Number(m) - 1];
          const style = statusStyles[item.status] ?? statusStyles.cancelled;

          return (
            <div key={item.id} className="bg-white rounded-[20px] border border-slate-100 overflow-hidden">

              {/* Top */}
              <div className="flex items-center justify-between px-4 pt-4 pb-3">
                <div>
                  <p className="text-[15px] font-bold text-blue-600">
                    #ORD-{item.order_number.split("-")[2]}
                  </p>
                  <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                    {monthName} {d}, {y}
                  </p>
                </div>
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full ${style.wrap}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                  {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                </span>
              </div>

              <div className="h-px bg-slate-100 mx-4" />

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-x-2 gap-y-3 px-4 py-3">
                {[
                  { label: "Customer", val: item.user_name },
                  { label: "Payment",  val: item.payment_method },
                ].map(({ label, val }) => (
                  <div key={label}>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-slate-400">{label}</p>
                    <p className="text-[14px] font-medium text-slate-700 mt-0.5">{val}</p>
                  </div>
                ))}
              </div>

              <div className="h-px bg-slate-100 mx-4" />

              {/* Footer */}
              <div className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-slate-400">Total</p>
                  <p className="text-[20px] font-bold text-slate-800 leading-none mt-0.5">${item.total_amount}</p>
                </div>

                <div className="flex gap-2 flex-wrap justify-end">
                  {item.status !== "shipped" && item.status !== "delivered" && item.status !== "cancelled" && (
                    <button
                      onClick={() => handleStatus("shipped", item)}
                      className="px-3 py-1.5 text-[12px] font-semibold rounded-xl bg-blue-50 border border-blue-200 text-blue-700"
                    >
                      Ship
                    </button>
                  )}
                  {item.status === "shipped" && (
                    <button
                      onClick={() => handleStatus("delivered", item)}
                      className="px-3 py-1.5 text-[12px] font-semibold rounded-xl bg-green-50 border border-green-200 text-green-700"
                    >
                      Deliver
                    </button>
                  )}
                  <button
                    onClick={() => navigate(`/orders/orderDetails/${item.id}`)}
                    className="px-3 py-1.5 text-[12px] font-semibold rounded-xl border border-slate-200 text-slate-700"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleDeleteOrder(item.id)}
                    className="px-3 py-1.5 text-[12px] font-semibold rounded-xl bg-red-50 border border-red-200 text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-5 px-1">
        <p className="text-[12px] font-medium text-slate-400">
          Showing {orders?.orders?.length + (AllOrdersPage - 1) * orders?.page_size} of {orders?.total} orders
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => orders?.has_prev && setAllOrdersPage((p) => p - 1)}
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600"
          >
            ‹
          </button>
          <button
            onClick={() => orders?.has_next && setAllOrdersPage((p) => p + 1)}
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}