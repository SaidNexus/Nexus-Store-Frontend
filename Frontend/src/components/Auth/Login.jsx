import { LockKeyhole, User } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useState, useContext } from "react";
import api from "../Api/api";
import { AuthContext } from "../Context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const { setToken, setIsAuthenticated } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!loginForm?.username) {
      setErrors({
        message: "Username is required",
        type: "username",
      });
      return;
    }
    if (!loginForm?.password) {
      setErrors({
        type: "password",
        message: "Password is required",
      });
      return;
    }
    setLoading(true);
    try {
      const response = await api.post("/auth/login", {
        username: loginForm.username,
        password: loginForm.password,
      });

      // Save Access Token
      if (response.data?.access_token) {
        setToken(response?.data?.access_token);
        localStorage.setItem("access_token", response.data.access_token);
      }
      navigate("/");
      return;
    } catch (err) {
      if (import.meta.env.DEV) {
        console.log(err?.response?.data?.detail);
      }
      setErrors(err?.response?.data?.detail);
      return;
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-slate-50 ">
      <div
        className="grid md:grid-cols-2 bg-white
       shadow-xl rounded-2xl p-6.5  w-full max-w-[90%] sm:max-w-4xl "
      >
        <form onSubmit={handleLogin}>
          <div className="flex flex-col w-full space-y-4 sm:text-center  md:border-r-2 border-slate-200 pr-7">
            <h1 className="text-3xl font-bold  text-sky-900">Login</h1>
            <div className="relative">
              <input
                type="text"
                value={loginForm.username}
                onChange={(e) => {
                  setLoginForm({ ...loginForm, username: e.target.value });
                  if (
                    errors?.type === "username" ||
                    errors?.type === "invalid_credentials"
                  ) {
                    setErrors({});
                  }
                }}
                placeholder="User Name"
                className={`w-full pl-11 pr-4 ${
                  errors?.type === "username" ||
                  errors?.type === "invalid_credentials"
                    ? "bg-red-100/80 border border-red-600 focus:ring-red-600 "
                    : "focus:ring-blue-500 border-slate-200 bg-slate-100"
                }
              py-2.5 rounded-xl text-slate-800 
              placeholder-slate-500 focus:outline-none 
              focus:ring-2 focus:border-transparent transition-all`}
              />
              <User className="absolute top-2.5 left-2.5 text-sky-900" />
            </div>
            {errors?.type === "username" && (
              <p className="text-red-600 text-start text-sm mt-1 font-semibold">
                {errors.message}
              </p>
            )}

            <div className="relative">
              <input
                value={loginForm.password}
                onChange={(e) => {
                  setLoginForm({ ...loginForm, password: e.target.value });
                  if (
                    errors?.type === "password" ||
                    errors?.type === "invalid_credentials"
                  ) {
                    setErrors({});
                  }
                }}
                type="password"
                placeholder="Password"
                className={`w-full pl-11 pr-4 ${
                  errors?.type === "password" ||
                  errors?.type === "invalid_credentials"
                    ? "bg-red-100/80 border border-red-600 focus:ring-red-600 "
                    : "focus:ring-blue-500 border-slate-200 bg-slate-100"
                }
              py-2.5 rounded-xl text-slate-800 
              placeholder-slate-500 focus:outline-none 
              focus:ring-2 focus:border-transparent transition-all`}
              />
              <LockKeyhole className="absolute top-2.5 left-2.5 text-sky-900" />
            </div>
            {(errors?.type === "password" ||
              errors?.type === "invalid_credentials") && (
              <p className="text-red-600 text-start text-sm mt-1 font-semibold">
                {errors.message}
              </p>
            )}

            <p className="text-slate-500 text-right hover:text-slate-700 hover:cursor-pointer">
              <Link to={"/forget"}>Forgot Password?</Link>
            </p>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 rounded-2xl text-2xl
                 text-white hover:shadow ${loading ? "bg-gray-500" : "bg-sky-800 hover:bg-sky-700 "}
                  hover:cursor-pointer transition-all`}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
            <p className="text-sky-700 hover:text-sky-900 hover:cursor-pointer text-right">
              <Link to={"/signup"}>Create New Account?</Link>
            </p>
          </div>
        </form>
        <div className=" hidden md:flex pl-5.5  items-center justify-center ">
          <img
            className="w-75"
            src="undraw_secure-login_m11a.svg"
            alt="shopping"
          />
        </div>
      </div>
    </div>
  );
}
