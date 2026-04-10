import { Outlet } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="flex max-w-7xl mx-auto px-6 lg:px-16 min-h-screen">
      <div className="flex flex-col flex-1  w-hidden">
        <div className="p-6 bg-slate-50  flex-1 ">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
