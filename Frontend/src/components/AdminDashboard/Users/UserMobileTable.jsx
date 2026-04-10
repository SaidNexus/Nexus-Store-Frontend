import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";

const avatarColors = [
  { bg: "bg-[#E6F1FB]", text: "text-[#185FA5]" },
  { bg: "bg-[#EAF3DE]", text: "text-[#3B6D11]" },
  { bg: "bg-[#FAEEDA]", text: "text-[#854F0B]" },
  { bg: "bg-[#FAECE7]", text: "text-[#993C1D]" },
  { bg: "bg-[#E1F5EE]", text: "text-[#085041]" },
];

function getAvatarColor(name = "") {
  const idx = name.charCodeAt(0) % avatarColors.length;
  return avatarColors[idx];
}

export default function UserMobileTable() {
  const { users, setUserPage } = useContext(AuthContext);

  return (
    <div className="px-4 py-4 bg-slate-50 min-h-screen">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-[17px] font-bold text-slate-800">Users</h1>
        <span className="text-[12px] font-medium text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
          {users?.users?.length + 8 * (users?.page - 1)} of {users?.total}
        </span>
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {users?.users?.map((item) => {
          const color = getAvatarColor(item.username);
          const isAdmin = item.role === "admin";

          return (
            <div
              key={item.id}
              className="bg-white rounded-[20px] border border-slate-100 overflow-hidden"
            >
              {/* Top */}
              <div className="flex items-center gap-3 px-4 pt-4 pb-3">
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                ) : (
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-[14px] flex-shrink-0 ${color.bg} ${color.text}`}>
                    {item?.username?.slice(0, 2).toUpperCase()}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <p className="text-[15px] font-semibold text-slate-800 truncate">
                    {item.username}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                    {item.email}
                  </p>
                </div>
              </div>

              <div className="h-px bg-slate-100 mx-4" />

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-x-2 gap-y-3 px-4 py-3">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-slate-400">Role</p>
                  <span className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-1 rounded-full mt-1 ${
                    isAdmin
                      ? "bg-[#E6F1FB] text-[#185FA5]"
                      : "bg-[#F1EFE8] text-[#444441]"
                  }`}>
                    {item.role.charAt(0).toUpperCase() + item.role.slice(1)}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.5px] text-slate-400">Status</p>
                  <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full mt-1 ${
                    item.is_active
                      ? "bg-[#EAF3DE] text-[#3B6D11]"
                      : "bg-[#FCEBEB] text-[#A32D2D]"
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${item.is_active ? "bg-[#3B6D11]" : "bg-[#A32D2D]"}`} />
                    {item.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-5 px-1">
        <p className="text-[12px] font-medium text-slate-400">
          Showing {users?.users?.length + 8 * (users?.page - 1)} of {users?.total} users
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => users?.has_prev && setUserPage((p) => p - 1)}
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600"
          >
            ‹
          </button>
          <button
            onClick={() => users?.has_next && setUserPage((p) => p + 1)}
            className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}