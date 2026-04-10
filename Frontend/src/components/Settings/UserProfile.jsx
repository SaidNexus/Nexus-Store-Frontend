import { useState, useContext, useRef } from "react";
import api from "../Api/api";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { useAppSnackbar } from "../Snackbar/Snackbar";
import { ChevronRight, FileUp } from "lucide-react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router";
export default function UserProfile() {
  const [mainImage, setMainImage] = useState(null);
  const [loading, setLoading] = useState({
    userData: false,
    userPhoto: false,
  });
  const fileRef = useRef(null);
  const navigate = useNavigate();
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const { date, userInfo, setUserInfo } = useContext(AuthContext);
  const { showSnackbar } = useAppSnackbar();
  const [edit, setEdit] = useState(false);
  const LocalImage =
    "https://tse1.mm.bing.net/th/id/OIP.mGJ1f7vnODgLf59xvNhWHQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3";
  const handleSendProfileData = async () => {
    try {
      setLoading({ ...loading, userData: true });
      await api.put(`/auth/me`, {
        full_name: userInfo.full_name,
        phone: userInfo.phone,
        address: userInfo.address,
        city: userInfo.city,
        country: userInfo.country,
        postal_code: userInfo.postal_code,
      });

      showSnackbar(`Profile Updated Successfully`, {
        variant: "success",
        autoHideDuration: 2000,
      });
    } catch (err) {
      if (import.meta.env.DEV) console.log("Server Error:", err.response?.data || err);
    } finally {
      setEdit(false);
      setLoading({ ...loading, userData: false });
    }
  };

  const handleSaveButton = async () => {
    if (edit) {
      handleSendProfileData();
    } else {
      setEdit(true);
    }
  };

  const handleUploadPhoto = async () => {
    const fileForm = new FormData();
    fileForm.append("file", mainImage);
    try {
      setLoading({ ...loading, userPhoto: true });
      const response = await api.post(`/upload/user-avatar`, fileForm);
      showSnackbar(`Profile Photo Updated Successfully`, {
        variant: "success",
        autoHideDuration: 2000,
      });
      if (import.meta.env.DEV) console.log(response);
      setMainImage(null);
      setUserInfo({ ...userInfo, avatar: response.data.data.url });
    } catch (err) {
      if (import.meta.env.DEV) console.log("Upload Error:", err.response?.data || err);
      showSnackbar(`Oops! That file type isn’t supported.`, {
        variant: "error",
        autoHideDuration: 3000,
      });
    } finally {
      setLoading({ loading, userPhoto: false });
    }
  };

  return (
    <div
      className=" max-w-7xl mx-auto py-24 px-6
    lg:px-16 space-y-8 flex-col m-auto min-h-screen"
    >
      <div className="space-y-3">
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
        <h1 className="text-xl font-bold">Profile Settings</h1>
        <p className="text-slate-500 font-semibold">
          Manage your account details and personal preferences.
        </p>
      </div>

      {/* Container */}
      <div className="w-full flex flex-col xl:flex-row gap-8">
        <div className="flex-1 rounded-2xl border border-gray-300 shadow flex flex-col pb-5">
          <div className="bg-gradient-to-r relative from-blue-500 rounded-t-2xl to-blue-400 flex-1">
            <img
              className="w-30 h-30 object-cover rounded-2xl relative left-8.5 top-14"
              src={`${mainImage ? URL.createObjectURL(mainImage) : userInfo?.avatar ? `${userInfo.avatar}` : LocalImage}`}
              alt="User Photo"
            />
            <div
              className="bg-slate-800 opacity-0 
            hover:opacity-40 w-30 h-30.5 flex items-center justify-center 
            absolute rounded-2xl top-14 left-8.5"
            >
              <FileUp
                onClick={() => fileRef.current.click()}
                className="hover:cursor-pointer text-white"
              />
              <input
                onChange={(e) => setMainImage(e.target.files[0])}
                ref={fileRef}
                hidden
                type="file"
              />
            </div>
          </div>
          <div className="flex-3 mt-22">
            <div className="w-[85%] m-auto space-y-3">
              <h1 className="text-xl font-bold capitalize">
                {userInfo?.full_name}
              </h1>
              <p className="font-semibold text-slate-600">
                @{userInfo?.username}
              </p>

              <div className="flex pb-4.5 border-b border-slate-300 gap-3.5">
                <p className="py-0.5 px-3.5 opacity-80 rounded-full bg-green-200 text-green-600">
                  Active
                </p>
                <p
                  className={`py-0.5 px-3.5 opacity-80 rounded-full ${
                    userInfo?.is_verified
                      ? "bg-blue-200 text-blue-600"
                      : "bg-red-200 text-red-600 "
                  }`}
                >
                  {userInfo?.is_verified ? "Verified" : "Unverified"}
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-600">EMAIL ADDRESS</p>
                <p className="font-semibold text-slate-800 w-auto ">
                  {userInfo?.email}
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-600">ROLE</p>
                <p className="font-semibold text-slate-800">{userInfo?.role}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-600">MEMMBER SINCE</p>
                <p className="font-semibold text-slate-800">
                  {months[date?.month - 1]} , {date?.day} , {date?.year}
                </p>
              </div>
              <div className="flex gap-4.5">
                <button
                  onClick={handleUploadPhoto}
                  disabled={loading?.userPhoto}
                  hidden={mainImage ? false : true}
                  className={`${loading?.userPhoto ? "bg-gray-500" : "bg-blue-600 shadow"} text-white py-1.5 px-3
                   text-nowrap rounded-xl cursor-pointer `}
                >
                  Save Photo
                </button>
                <button
                  hidden={mainImage ? false : true}
                  className="bg-blue-600 text-white py-1.5 px-3 rounded-xl cursor-pointer shadow "
                  onClick={() => setMainImage("")}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="flex-4 sm:space-y-3 rounded-2xl border border-gray-300 shadow">
          <div className="p-4.5 border-b border-slate-300">
            <h1 className="text-xl font-semibold text-slate-900">
              Personal Information
            </h1>
            <p className="text-slate-600">
              Update your personal details and how we can reach you.
            </p>
          </div>

          <div className="flex sm:flex-row flex-col p-6 sm:gap-18 gap-5">
            <div className="flex flex-col flex-1 space-y-3">
              <label className="font-semibold">Full Name</label>
              <input
                type="text"
                value={userInfo?.full_name}
                onChange={(e) => {
                  setUserInfo({ ...userInfo, full_name: e.target.value });
                }}
                disabled={edit ? false : true}
                placeholder="User Name..."
                className={`py-2 rounded-xl border-slate-300
              pl-2.5 outline-transparent
              ${
                !edit
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed opacity-70"
                  : "focus:ring-3  focus:ring-blue-500 border-slate-300 border transition-all"
              }`}
              />
            </div>

            <div className="flex flex-col flex-1 space-y-3 relative">
              <label className="font-semibold">Phone Number</label>

              <PhoneInput
                limitMaxLength={11}
                placeholder="User Phone Number..."
                disabled={edit ? false : true}
                className={`py-2 rounded-xl pl-2.5 outline-transparent               ${
                  !edit
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed opacity-70"
                    : "focus:ring-3 focus:ring-blue-500 border-slate-300 border transition-all"
                }`}
                value={userInfo?.phone}
                country={userInfo?.country || "EG"}
                onChange={(value) => setUserInfo({ ...userInfo, phone: value })}
              />
            </div>
          </div>

          <div className="flex flex-col flex-1 space-y-3 p-6">
            <label className="font-semibold">Mailing Address</label>
            <input
              disabled={edit ? false : true}
              placeholder="User Mailing Address..."
              value={userInfo?.address}
              onChange={(e) => {
                setUserInfo({ ...userInfo, address: e.target.value });
              }}
              type="text"
              className={`py-2 rounded-xl pl-2.5 outline-transparent
              ${
                !edit
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed opacity-70"
                  : "focus:ring-3 focus:ring-blue-500 border-slate-300 border transition-all"
              }`}
            />
          </div>

          {/* Country && City && postel code */}
          <div className="flex flex-col sm:flex-row">
            <div className="flex flex-col flex-1 space-y-3 p-6">
              <label className="font-semibold">City</label>
              <input
                disabled={edit ? false : true}
                placeholder="User City..."
                type="text"
                value={userInfo?.city}
                onChange={(e) => {
                  setUserInfo({ ...userInfo, city: e.target.value });
                }}
                className={`py-2 rounded-xl pl-2.5 outline-transparent
              ${
                !edit
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed opacity-70"
                  : "focus:ring-3 focus:ring-blue-500 border-slate-300 border transition-all"
              }`}
              />
            </div>
            <div className="flex flex-col flex-1 space-y-3 p-6">
              <label className="font-semibold">Country</label>
              <select
                onChange={(e) =>
                  setUserInfo({ ...userInfo, country: e.target.value })
                }
                disabled={!edit}
                value={userInfo?.country}
                className={`py-2 rounded-xl pl-2.5 outline-transparent
             ${
               !edit
                 ? "bg-gray-200 text-gray-500 cursor-not-allowed opacity-70"
                 : "focus:ring-3 focus:ring-blue-500 border-slate-300 border transition-all"
             }`}
              >
                <option value="EG">Egypt</option>
                <option value="SA">Saudi Arabia</option>
                <option value="AE">United Arab Emirates</option>
                <option value="KW">Kuwait</option>
                <option value="QA">Qatar</option>
                <option value="BH">Bahrain</option>
                <option value="OM">Oman</option>
                <option value="JO">Jordan</option>
                <option value="LB">Lebanon</option>
                <option value="MA">Morocco</option>
                <option value="DZ">Algeria</option>
                <option value="TN">Tunisia</option>
                <option value="IQ">Iraq</option>
                <option value="SD">Sudan</option>
                <option value="PS">Palestine</option>
                <option value="YE">Yemen</option>
              </select>
            </div>

            <div className="flex flex-col flex-1 space-y-3 p-6">
              <label className="font-semibold">Postal Code</label>
              <input
                disabled={edit ? false : true}
                value={userInfo?.postal_code}
                onChange={(e) =>
                  setUserInfo({ ...userInfo, postal_code: e.target.value })
                }
                placeholder="Country Postal Code..."
                type="text"
                className={`py-2 rounded-xl pl-2.5 outline-transparent
              ${
                !edit
                  ? "bg-gray-200 text-gray-500 cursor-not-allowed opacity-70"
                  : "focus:ring-3 focus:ring-blue-500 border-slate-300 border transition-all"
              }`}
              />
            </div>
          </div>
          <div className="sm:w-[40%] w-full sm:ml-auto p-6 gap-4.5 flex justify-end">
            <button
              disabled={edit ? false : true}
              onClick={() => setEdit(false)}
              className={`${
                !edit
                  ? "opacity-0"
                  : " border border-slate-300 rounded-xl py-1.5 px-5 text-base text-slate-600  hover:border-slate-800 transition-all hover:cursor-pointer hover:text-slate-800"
              } 
                   `}
            >
              Cancel
            </button>
            <button
              onClick={handleSaveButton}
              disabled={loading?.userData && edit}
              className={`${loading?.userData && edit ? "bg-gray-500" : "bg-blue-600 shadow "}
                  rounded-xl py-1.5 px-5 text-white`}
            >
              {loading.userData
                ? "Saving..."
                : edit
                  ? "Save Changes"
                  : "Change"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
