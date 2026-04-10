import {
  User,
  ShoppingCart,
  Search,
  ShoppingBag,
  LogOut,
  Settings,
  LayoutDashboard,
  SquareChartGantt,
  LogIn,
} from "lucide-react";
import { Link } from "react-router-dom";
import { CartContext } from "../Context/CartContext";
import { useContext, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { useLocation } from "react-router-dom";
import api from "../Api/api";

export default function Header() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);
  const { token, setToken, userInfo, setUserInfo } = useContext(AuthContext);
  const { cart, setCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const dashboardBtn = [
    { label: "Categories", path: "categories" },
    { label: "Products", path: "products" },
    { label: "Orders", path: "orders" },
    { label: "Users", path: "users" },
  ];
  const NavigateBtn = [
    { label: "Orders", icon: SquareChartGantt },
    { label: "Cart", icon: ShoppingCart },
    { label: "Settings", icon: Settings },
  ];

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      localStorage.removeItem("access_token");
      setCart({ items: [] });
      setToken('');
      setUserInfo(null);
      navigate("/home");
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <header className="w-full border-b bg-white border-slate-200 shadow-[0_1px_6px_rgba(0,0,0,0.04)] fixed top-0 z-50">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between py-3 px-4 sm:px-6 lg:px-16">
        {/* Logo */}
        <Link
          to="/home"
          className={`
            ${isAdmin ? "sm:flex hidden" : ""}
            flex items-center gap-2 `}
        >
          <div className="p-2 bg-[#2455d1] rounded-xl">
            <ShoppingBag className="w-5 h-5 sm:w-5 sm:h-5 md:w-7 md:h-7 text-white" />
          </div>
          <h1
            className={`text-lg sm:mr-0 mr-1.5 sm:text-xl md:text-2xl font-semibold tracking-tight`}
          >
            Nexus Store
          </h1>
        </Link>

        {/* Search */}

        {!isAdmin ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate(`/search/${search}`);
            }}
            className="hidden md:flex relative flex-1 w-2xl px-6.5"
          >
            <input
              onChange={(e) => setSearch(e.target.value)}
              value={search}
              type="text"
              className="w-full border border-gray-300 rounded pl-9 pr-12 py-2
              text-[#111827] placeholder:text-[#6B7280]
              focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="Search for products..."
            />
            <Search className="absolute left-9 text-slate-500 top-1/2 -translate-y-1/2 w-5 h-5 " />
          </form>
        ) : (
          ""
        )}

        {isAdmin ? (
          <div className="flex gap-3  md:gap-4.5">
            {dashboardBtn.map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(`/admin/${item.label.toLowerCase()}`)}
                className={`${location.pathname.startsWith(`/admin/${item.path}`) ? "bg-blue-100/70 text-blue-500 " : "text-slate-500"} py-2 px-4 rounded-xl
                font-bold hover:cursor-pointer transition-all`}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : (
          ""
        )}

        {/* Icons */}
        <div className="flex items-center gap-6 ">
          <div
            onClick={() => navigate("/cart")}
            className={` ${isAdmin ? "sm:block hidden" : ""} relative group cursor-pointer `}
          >
            <ShoppingCart className="w-7 h-7  transition relative cursor-pointer text-slate-600" />
            {cart && cart?.items?.length > 0 ? (
              <span className="absolute -top-2 -right-2.5 bg-slate-700 text-white font-bold text-[13px] rounded-full px-1.5">
                {cart?.items?.length}
              </span>
            ) : (
              ""
            )}
          </div>

          <div className="relative" ref={menuRef}>
            <div
              onClick={() => setOpen((prev) => !prev)}
              className="w-9 h-9 cursor-pointer"
            >
              {userInfo?.avatar ? (
                <img
                  src={`${userInfo?.avatar}`}
                  alt="avatar"
                  className="w-9 h-9 rounded-full object-cover border"
                  onError={(e) => (e.target.src = "/default-avatar.png")}
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-slate-200 flex items-center justify-center">
                  <User className="w-5 h-5 text-slate-600" />
                </div>
              )}
            </div>

            <div
              className={`absolute bg-white text-slate-900 border border-slate-300
                          shadow-xl w-40 sm:w-50 rounded-xl top-12 right-4
                          transition-all duration-200 text-left
                        ${
                          open
                            ? "opacity-100 visible scale-100"
                            : "opacity-0 invisible scale-95"
                        }
                        `}
            >
              {/* USER ACCOUNT INFO */}
              {token ? (
                <div className="px-2.5 py-2.5 border-b border-slate-200">
                  <h1 className="text-slate-400 text-sm font-bold">ACCOUNT</h1>
                  <p className="text-md font-bold text-slate-700">
                    {userInfo?.full_name}
                  </p>
                  <p className="text-sm font-semibold text-slate-400">
                    {userInfo?.email}
                  </p>
                </div>
              ) : (
                ""
              )}
              {/*=== USER ACCOUNT INFO ===*/}

              {/* NAVIGATE ADMIN AND CUSTOMER */}
              <div>
                {userInfo?.role === "admin" ? (
                  <p
                    onClick={() => {
                      if (isAdmin) {
                        navigate("/home");
                      } else {
                        navigate("/admin");
                      }
                    }}
                    className="px-3 flex gap-3 py-2 items-center hover:bg-blue-50/80 hover:cursor-pointer transition-all"
                  >
                    <LayoutDashboard
                      className="w-5 h-5 text-slate-400"
                      strokeWidth={"2.5px"}
                    />
                    {!isAdmin ? "Admin" : "Home"}
                  </p>
                ) : (
                  ""
                )}

                {NavigateBtn.map((item, index) => (
                  <p
                    key={index}
                    onClick={() => {
                      if (item.label === "Settings" && !token) {
                        navigate("/login");
                      } else {
                        navigate(`/${item.label}`);
                        setOpen(false);
                      }
                    }}
                    className="px-3 flex gap-3 py-2 items-center hover:bg-blue-50/80 hover:cursor-pointer transition-all"
                  >
                    <item.icon
                      className="w-5 h-5 text-slate-400"
                      strokeWidth={"2.5px"}
                    />
                    {item.label}
                  </p>
                ))}

                {!token ? (
                  <p
                    onClick={() => navigate("/login")}
                    className="px-3 flex gap-3 py-3 items-center border-t text-blue-400 font-semibold
                   border-slate-200 hover:bg-blue-50/80 hover:cursor-pointer rounded-b-2xl transition-all"
                  >
                    <LogIn className="w-5 h-5 " strokeWidth={"2.5px"} />
                    Login
                  </p>
                ) : (
                  <p
                    onClick={handleLogout}
                    className="px-3 flex gap-3 py-3 items-center border-t text-red-400 font-semibold
                   border-slate-200 hover:bg-red-50/80 hover:cursor-pointer rounded-b-2xl transition-all"
                  >
                    <LogOut className="w-5 h-5 " strokeWidth={"2.5px"} />
                    Logout
                  </p>
                )}
              </div>
              {/*=== NAVIGATE ADMIN AND CUSTOMER ===*/}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
