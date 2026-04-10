import {  Mail } from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

export default function Forget() {
    const [resetEmail,setResetEmail] = useState('')
    return (
    <div className="w-screen h-screen flex items-center justify-center bg-slate-50 ">
      <div className="grid md:grid-cols-2
       bg-white shadow-xl rounded-2xl p-6.5  w-full sm:max-w-4xl max-w-[90%]">
        <div className="flex flex-col w-full space-y-4 sm:text-center  md:border-r-2 border-slate-200 pr-7">
          <h1 className="text-3xl font-bold  text-sky-900">Reset Password</h1>
          <p>Enter your email to receive a reset link</p>
          <div className="relative">
            <input
            value={resetEmail}
            onChange={(e)=>{setResetEmail(e.target.value)}}
              type="email"
              placeholder="Email"
              className="w-full pl-11 pr-4
                py-2.5 bg-slate-100  border-slate-200 rounded-xl text-slate-800 
                 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <Mail className="absolute top-2.5 left-2.5 text-sky-900" />
          </div>

          <button
            className="w-full bg-sky-800 py-2 rounded-2xl text-2xl text-white hover:shadow 
          hover:cursor-pointer hover:bg-sky-700 transition-all"
          >
            Send Reset Link
          </button>
          <p className="text-sky-700 underline hover:text-sky-900 hover:cursor-pointer text-right">
            <Link to={"/login"}>Back to Login</Link>
          </p>
        </div>

        <div className=" hidden md:flex pl-5.5  items-center justify-center ">
          <img
            className="w-75"
            src="undraw_forgot-password_nttj.svg"
            alt="shopping"
          />
        </div>
      </div>
    </div>
  );
}
