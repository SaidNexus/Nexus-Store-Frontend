import { ChevronRight, UserRound, LockKeyhole } from "lucide-react";
import { useNavigate } from "react-router";

export default function Settings() {
  
  const navigate = useNavigate();

  return (
    <section className="py-12 md:py-16 lg:py-18 h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 h-full space-y-8 flex-col m-auto pt-8 pb-20 ">
        <div className="flex items-center gap-2.5">
          <span
            onClick={() => navigate("/")}
            className="text-slate-500 hover:text-slate-900 transition-all hover:cursor-pointer"
          >
            Home
          </span>
          <ChevronRight className="w-4 text-slate-700" />
          <p className="text-blue-600 font-semibold">Settings</p>
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold">Profile Settings</h1>
          <p className="text-slate-500 font-semibold">
            Manage your account and preferences.
          </p>
        </div>

        <div className="flex gap-4.5 sm:flex-row flex-col">
          <div
            onClick={() => navigate("userprofile")}
            className="shadow bg-white rounded-2xl p-6 space-y-5 sm:w-sm hover:shadow-xl transition-all hover:cursor-pointer"
          >
            <div className="bg-blue-100 w-11 text-center rounded-2xl p-2.5">
              <UserRound className="text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-semibold">Profile</p>
              <p>Update your personal information and profile photo</p>
            </div>
          </div>

          <div
            onClick={() => navigate("security")}
            className="shadow bg-white rounded-2xl p-6 space-y-5 sm:w-sm hover:shadow-xl transition-all hover:cursor-pointer"
          >
            <div className="bg-blue-100 w-11 text-center rounded-2xl p-2.5">
              <LockKeyhole className="text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-semibold">Security</p>
              <p>Change your password and manage account security.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
