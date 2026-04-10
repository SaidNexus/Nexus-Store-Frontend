import { AtSign, LockKeyhole, Mail, User } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useNavigate } from "react-router-dom";
import api from "../Api/api";

export default function SignUp() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorAfterSignUp, setErrorAfterSignUp] = useState("");
  const [sigUpForm, setSigUpForm] = useState({
    full_name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "customer",
  });
  const handleSignUp = async () => {
    let newErrors = {};

    if (!sigUpForm.full_name) {
      newErrors.full_name = "Full name is required";
    } else if (sigUpForm.full_name.length < 4) {
      newErrors.full_name = "Full name is too short";
    }

    if (!sigUpForm.username) {
      newErrors.username = "Username is required";
    } else if (sigUpForm.username.length < 4) {
      newErrors.username = "Username is too short";
    }

    if (!sigUpForm.email) {
      newErrors.email = "Email is required";
    } else if (!sigUpForm.email.includes("@")) {
      newErrors.email = "Invalid email";
    }

    if (!sigUpForm.password) {
      newErrors.password = "Password is required";
    } else if (sigUpForm.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (sigUpForm.password !== sigUpForm.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;
    try {
      setLoading(true);
      await api.post("/auth/register", {
        email: sigUpForm.email,
        username: sigUpForm.username,
        password: sigUpForm.password,
        full_name: sigUpForm.full_name,
        phone: sigUpForm.phone,
        role: sigUpForm.role,
      });
      navigate("/login");
    } catch (error) {
      setErrorAfterSignUp({
        type: error?.response?.data?.detail?.type,
        message:
          error?.response?.data?.detail?.message ||
          error?.response?.data?.detail,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-slate-50 ">
      <div
        className="grid md:grid-cols-2
       bg-white shadow-xl rounded-2xl p-6.5  w-full sm:max-w-4xl max-w-[90%]"
      >
        <div className="flex flex-col w-full space-y-4 sm:text-center  md:border-r-2 border-slate-200 pr-7">
          <h1 className="text-3xl font-bold  text-sky-900">Creat Account</h1>
          <div className="relative">
            <input
              value={sigUpForm.full_name}
              onChange={(e) => {
                setSigUpForm({ ...sigUpForm, full_name: e.target.value });
                setErrors((prev) => ({ ...prev, full_name: "" }));
              }}
              type="text"
              placeholder="Full Name"
              className={`w-full pl-11  pr-4 
                py-2.5 rounded-xl text-slate-800 ${
                  errors?.full_name
                    ? "bg-red-100/80 border focus:ring-red-600 border-red-500 "
                    : "focus:ring-blue-500 bg-slate-100 border-slate-200"
                }
                 placeholder-slate-500 focus:outline-none focus:ring-2  focus:border-transparent transition-all`}
            />
            <User className="absolute top-2.5 left-2.5 text-sky-900" />
          </div>
          {errors.full_name && (
            <p className="text-red-600 text-start text-sm mt-1 font-semibold">
              {errors.full_name}
            </p>
          )}
          <div className="relative">
            <input
              value={sigUpForm.username}
              onChange={(e) => {
                setSigUpForm({ ...sigUpForm, username: e.target.value });
                setErrors((prev) => ({ ...prev, username: "" }));
                if (errorAfterSignUp?.type === "username_exists") {
                  setErrorAfterSignUp(null);
                }
              }}
              type="text"
              placeholder="User Name"
              className={`w-full pl-11 pr-4 ${
                errors.username || errorAfterSignUp?.type === "username_exists"
                  ? "bg-red-100/80 border border-red-600 focus:ring-red-600 "
                  : "focus:ring-blue-500 border-slate-200 bg-slate-100"
              }
                py-2.5 rounded-xl text-slate-800 
                 placeholder-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all`}
            />
            <AtSign className="absolute top-2.5 left-2.5 text-sky-900" />
          </div>
          {(errors.username ||
            errorAfterSignUp?.type === "username_exists") && (
            <p className="text-red-600 text-start text-sm mt-1 font-semibold">
              {errors.username || errorAfterSignUp?.message}
            </p>
          )}
          <div className="relative">
            <input
              value={sigUpForm.email}
              onChange={(e) => {
                setSigUpForm({ ...sigUpForm, email: e.target.value });
                setErrors((prev) => ({ ...prev, email: "" }));
                if (
                  errorAfterSignUp?.type === "email_exists" ||
                  errorAfterSignUp?.type === "invalid_email"
                ) {
                  setErrorAfterSignUp(null);
                }
              }}
              type="email"
              placeholder="Email"
              className={`w-full pl-11 pr-4 ${
                errors.email ||
                errorAfterSignUp?.type === "email_exists" ||
                errorAfterSignUp?.type === "invalid_email"
                  ? "bg-red-100/80 border border-red-600 focus:ring-red-600 "
                  : "focus:ring-blue-500 border-slate-200 bg-slate-100"
              }
              py-2.5 rounded-xl text-slate-800 
              placeholder-slate-500 focus:outline-none focus:ring-2
              focus:border-transparent transition-all`}
            />
            <Mail className="absolute top-2.5 left-2.5 text-sky-900" />
          </div>
          {(errors.email ||
            errorAfterSignUp?.type === "email_exists" ||
            errorAfterSignUp?.type === "invalid_email") && (
            <p className="text-red-600 text-start text-sm mt-1 font-semibold">
              {errors.email || errorAfterSignUp?.message}
            </p>
          )}
          <div className="relative">
            <PhoneInput
              limitMaxLength={11}
              placeholder="Phone Number"
              className="w-full phone-input"
              defaultCountry="EG"
              value={sigUpForm.phone}
              onChange={(value) => {
                setSigUpForm({ ...sigUpForm, phone: value });
              }}
            />
          </div>

          <div className="relative">
            <input
              minLength={8}
              value={sigUpForm.password}
              onChange={(e) => {
                setSigUpForm({ ...sigUpForm, password: e.target.value });
                setErrors((prev) => ({ ...prev, password: "" }));
              }}
              type="password"
              placeholder="Password"
              className={`w-full pl-11 pr-4 ${
                errors.password
                  ? "bg-red-100/80 border border-red-600 focus:ring-red-600 "
                  : "focus:ring-blue-500 border-slate-200 bg-slate-100"
              }
                py-2.5 rounded-xl text-slate-800 
                 placeholder-slate-500 focus:outline-none focus:ring-2
                   focus:border-transparent transition-all`}
            />
            <LockKeyhole className="absolute top-2.5 left-2.5 text-sky-900" />
          </div>
          {errors.password && (
            <p className="text-red-600 text-start text-sm mt-1 font-semibold">
              {errors.password}
            </p>
          )}
          <div className="relative">
            <input
              minLength={8}
              value={sigUpForm.confirmPassword}
              onChange={(e) => {
                setSigUpForm({ ...sigUpForm, confirmPassword: e.target.value });
                setErrors((prev) => ({ ...prev, confirmPassword: "" }));
              }}
              type="password"
              placeholder="Confirm Password"
              className={`w-full pl-11 pr-4 ${
                errors.confirmPassword
                  ? "bg-red-100/80 border border-red-600 focus:ring-red-600 "
                  : "focus:ring-blue-500 border-slate-200 bg-slate-100 "
              }
                py-2.5 rounded-xl text-slate-800 
                 placeholder-slate-500 focus:outline-none focus:ring-2
                  focus:border-transparent transition-all`}
            />
            <LockKeyhole className="absolute top-2.5 left-2.5 text-sky-900" />
          </div>
          {errors.confirmPassword && (
            <p className="text-red-600 text-start text-sm mt-1 font-semibold">
              {errors.confirmPassword}
            </p>
          )}
          <button
            disabled={loading}
            onClick={handleSignUp}
            className={`w-full py-2 rounded-2xl text-2xl
                 text-white hover:shadow ${loading ? "bg-gray-500" : "bg-sky-800 hover:bg-sky-700 "}
                  hover:cursor-pointer transition-all`}
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
          <p>
            Already have an account?
            <span className="text-sky-700 hover:cursor-pointer hover:text-sky-900">
              <Link to={"/login"}>Login</Link>{" "}
            </span>
          </p>
        </div>

        <div className=" hidden md:flex pl-5.5  items-center justify-center ">
          <img
            className="w-75"
            src="undraw_book-lover_m9n3.svg"
            alt="shopping"
          />
        </div>
      </div>
    </div>
  );
}
