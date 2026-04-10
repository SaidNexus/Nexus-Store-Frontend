import LockIcon from "@mui/icons-material/Lock";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import api from "../Api/api";
import { useAppSnackbar } from "../Snackbar/Snackbar";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";

export default function Security() {
  const navigate = useNavigate();
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const { showSnackbar } = useAppSnackbar();
  const [loading, setLoading] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [ChangePasswordForm, setChangePasswordForm] = useState({
    currentPassword: null,
    newPassword: null,
    confirmNewPassword: null,
  });

  const handelChangePassword = async () => {
    if (passwordStrength < 4) {
      const remaining = 4 - passwordStrength;

      showSnackbar(
        `Your password is missing ${remaining} more requirement${remaining > 1 ? "s" : ""}`,
        {
          variant: "error",
          autoHideDuration: 2000,
        },
      );
      return;
    } else if (
      ChangePasswordForm?.newPassword !== ChangePasswordForm?.confirmNewPassword
    ) {
      showSnackbar("Passwords don't match", {
        variant: "error",
        autoHideDuration: 2000,
      });
      return;
    } else if (
      ChangePasswordForm?.currentPassword === ChangePasswordForm?.newPassword
    ) {
      showSnackbar("New password must be different from the current password", {
        variant: "error",
        autoHideDuration: 2000,
      });
      return;
    }

    try {
      setLoading(true);
      await api.post(`/auth/change-password`, {
        old_password: ChangePasswordForm?.currentPassword,
        new_password: ChangePasswordForm?.newPassword,
      });

      setChangePasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmNewPassword: "",
      });
      setPasswordStrength(0);
      showSnackbar("Password changed successfully", {
        variant: "success",
        autoHideDuration: 2000,
      });
    } catch (err) {
      if (import.meta.env.DEV) console.error("Security update error:", err);
      if (err?.response?.data?.detail === "كلمة المرور القديمة غير صحيحة") {
        showSnackbar("Current password is incorrect", {
          variant: "error",
          autoHideDuration: 2000,
        });
      } else {
        showSnackbar("Something went wrong. Please try again.", {
          variant: "error",
          autoHideDuration: 2000,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNewPasswordChange = (e) => {
    const value = e.target.value;

    setChangePasswordForm((prev) => ({
      ...prev,
      newPassword: value,
    }));

    let strength = 0;

    if (value.length >= 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[@$!%*#)(+_?&]/.test(value)) strength++;
    setPasswordStrength(strength);
  };

  return (
    <div className="w-6xl m-auto py-24 min-h-screen space-y-7 max-w-[90%]">
      <div className="flex items-center gap-2.5">
        <span
          onClick={() => navigate("/")}
          className="text-slate-500 hover:text-slate-900 transition-all hover:cursor-pointer"
        >
          Home
        </span>
        <ChevronRight className="w-4 text-slate-700" />
        <span
          onClick={() => navigate("/settings")}
          className="text-slate-500 hover:text-slate-900 transition-all hover:cursor-pointer"
        >
          Settings
        </span>
        <ChevronRight className="w-4 text-slate-700" />
        <p className="text-blue-600 font-semibold">User Profile</p>
      </div>
      <div className="space-y-1.5">
        <h1 className="flex space-x-2 items-center">
          <LockIcon className="text-blue-600 " />
          <p className="text-2xl font-extrabold">Security Settings</p>
        </h1>
        <p className="text-slate-500">
          Update your password to keep your account secure.
        </p>
      </div>

      <div className="bg-white shadow  rounded-xl border-slate-300 xl:5 4xl md:w-2xl sm:w-xl pt-5.5  w-[90%] space-y-5.5 ">
        <div className="border-b border-slate-300 pb-7 px-5.5">
          <h1 className="text-xl font-semibold">Change Password</h1>
          <p className="text-slate-500">
            Make sure your password is at least 8 characters long and includes a
            capital letter, a number, and a special symbol.
          </p>
        </div>

        {/* Current Password */}
        <div className="flex flex-col space-y-1.5 px-5.5">
          <label className="text-slate-900 font-semibold">
            Current Password
          </label>
          <div className="relative">
            <input
              name="currentPassword"
              className="border w-full border-slate-300 pl-4.5 rounded py-2
              outline-0 focus:ring-1 focus:ring-blue-600 transition-all"
              value={ChangePasswordForm.currentPassword || ""}
              onChange={(e) =>
                setChangePasswordForm({
                  ...ChangePasswordForm,
                  currentPassword: e.target.value,
                })
              }
              type={showCurrentPassword ? "text" : "password"}
              placeholder="Enter current password"
            />
            {showCurrentPassword ? (
              <VisibilityOffIcon
                onClick={() => setShowCurrentPassword(false)}
                className="absolute top-1/2 -translate-1/2 right-0 text-slate-600 hover:cursor-pointer"
              />
            ) : (
              <RemoveRedEyeIcon
                onClick={() => setShowCurrentPassword(true)}
                className="absolute top-1/2 -translate-1/2 right-0 text-slate-600 hover:cursor-pointer"
              />
            )}
          </div>
        </div>

        {/* New Password */}
        <div className="flex flex-col space-y-1.5 px-5.5">
          <label className="text-slate-900 font-semibold">New Password</label>
          <div className="relative">
            <input
              className="border w-full border-slate-300 pl-4.5 rounded py-2
              outline-0 focus:ring-1 focus:ring-blue-600 transition-all"
              type={showNewPassword ? "text" : "password"}
              name="newPassword"
              value={ChangePasswordForm.newPassword || ""}
              onChange={handleNewPasswordChange}
              placeholder="Enter new password"
            />
            {showNewPassword ? (
              <VisibilityOffIcon
                onClick={() => setShowNewPassword(false)}
                className="absolute top-1/2 -translate-1/2 right-0 text-slate-600 hover:cursor-pointer"
              />
            ) : (
              <RemoveRedEyeIcon
                onClick={() => setShowNewPassword(true)}
                className="absolute top-1/2 -translate-1/2 right-0 text-slate-600 hover:cursor-pointer"
              />
            )}
          </div>
        </div>

        <div>
          <div className="flex gap-1.5 px-5.5">
            <div
              className={`w-full py-0.5 rounded-full ${
                passwordStrength >= 1 ? "bg-blue-500" : "bg-slate-300"
              }`}
            />
            <div
              className={`w-full py-0.5 rounded-full ${
                passwordStrength >= 2 ? "bg-blue-500" : "bg-slate-300"
              }`}
            />
            <div
              className={`w-full py-0.5 rounded-full ${
                passwordStrength >= 3 ? "bg-blue-500" : "bg-slate-300"
              }`}
            />
            <div
              className={`w-full py-0.5 rounded-full ${
                passwordStrength >= 4 ? "bg-blue-500" : "bg-slate-300"
              }`}
            />
          </div>
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col space-y-1.5 px-5.5">
          <label className="text-slate-900 font-semibold">
            Confirm New Password
          </label>
          <div className="relative">
            <input
              value={ChangePasswordForm?.confirmNewPassword}
              name="confirmNewPassword"
              className="border w-full border-slate-300 pl-4.5 rounded py-2
              outline-0 focus:ring-1 focus:ring-blue-600 transition-all"
              onChange={(e) =>
                setChangePasswordForm({
                  ...ChangePasswordForm,
                  confirmNewPassword: e.target.value,
                })
              }
              type={showConfirmNewPassword ? "text" : "password"}
              placeholder="Confirm new password"
            />
            {showConfirmNewPassword ? (
              <VisibilityOffIcon
                onClick={() => setShowConfirmNewPassword(false)}
                className="absolute top-1/2 -translate-1/2 right-0 text-slate-600 hover:cursor-pointer"
              />
            ) : (
              <RemoveRedEyeIcon
                onClick={() => setShowConfirmNewPassword(true)}
                className="absolute top-1/2 -translate-1/2 right-0 text-slate-600 hover:cursor-pointer"
              />
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-6.5 items-center px-5.5">
          <p className="text-slate-600 font-bold hover:text-slate-800 hover:cursor-pointer transition-all">
            Cancel
          </p>
          <button
            disabled={passwordStrength < 4 && loading}
            onClick={handelChangePassword}
            className={`text-white ${loading ? "bg-gray-600" : "shadow-xl bg-blue-600"} font-semibold 
             rounded-md py-2.5 px-6.5 
            ${passwordStrength < 4 ? "opacity-50 cursor-not-allowed" : "hover:cursor-pointer"}`}
          >
            Update Password
          </button>
        </div>

        {/* Info */}
        <div className="bg-blue-50 flex gap-4 p-5 rounded-xl">
          <div className="bg-blue-500 min-w-4 h-4 relative top-1 rounded-full flex items-center justify-center">
            <PriorityHighIcon className="text-white" sx={{ width: "14px" }} />
          </div>

          <p className="text-slate-600 text-sm leading-relaxed">
            Password changes will log you out of all other active sessions. You
            will need to sign back in on your other devices.
          </p>
        </div>
      </div>
    </div>
  );
}
