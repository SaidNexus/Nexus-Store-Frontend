import { useContext } from "react";
import { AuthContext } from "../../Context/AuthContext";
import UserMobileTable from "./UserMobileTable";
import ProductTableSkeleton from "../Inventory/ProductTableSkeleton";
import ProductMobileSkeleton from '../Inventory/ProductMobileSkeleton'

export default function Users() {
  const { users, setUserPage, usersLoading } = useContext(AuthContext);

  return (
    <div className="py-24 space-y-5">
      <h1 className="text-3xl font-bold">Users Management</h1>
      {/* Table */}
      <div className="bg-white rounded-xl shadow mt-10 hidden sm:block">
        {usersLoading ? (
          <ProductTableSkeleton />
        ) : (
          <table className="w-full text-left border-collapse">
            <thead className="border-b border-slate-200 text-slate-600 text-sm">
              <tr>
                <th className="px-6 py-4 font-medium">USER INFORMATION</th>
                <th className="px-6 py-4 font-medium">ROLE</th>
                <th className="px-6 py-4 font-medium">STATUS</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {users?.users?.map((item) => {
                return (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50 transition border-slate-200"
                  >
                    <td className="px-6 py-4 ">
                      <div className="flex gap-4.5">
                        {item.avatar ? (
                          <div>
                            <img
                              className="w-12 h-12 rounded-full object-cover "
                              src={item.avatar}
                              alt="user_Img"
                            />
                          </div>
                        ) : (
                          <p className="w-5 h-5 p-5 flex items-center justify-center rounded-full bg-slate-700 text-white">
                            {item?.username?.slice(0, 2)}
                          </p>
                        )}
                        <div>
                          <h1 className="font-bold text-blue-500">
                            {item.username}
                          </h1>
                          <p className="text-slate-500">{item.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">{item.role}</td>
                    <td className="px-6 py-4">
                      <p className="text-green-700 bg-green-100 font-semibold w-14 text-center rounded-full">
                        {item.is_active ? "Active" : "Inactive"}
                      </p>
                    </td>
                  </tr>
                );
              })}
              <tr>
                <td colSpan={7} className="px-6 py-4 bg-slate-50">
                  <div className=" flex justify-between">
                    <div className="flex space-x-1.5 text-slate-500 font-semibold">
                      <p>Showing</p>
                      <p>{users?.users?.length + 8 * (users?.page - 1)}</p>
                      <p>of</p>
                      <p>{users?.total}</p>
                      <p>users</p>
                    </div>

                    <div className="flex gap-3.5">
                      <button
                        onClick={() => {
                          if (users?.has_prev) {
                            setUserPage((prev) => prev - 1);
                          }
                        }}
                        className={`${
                          users?.has_prev
                            ? "bg-white hover:cursor-pointer shadow"
                            : "bg-slate-400 text-white"
                        } 
                      font-semibold border border-slate-200 rounded-xl py-1.5 px-3.5 `}
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => {
                          if (users?.has_next) {
                            setUserPage((prev) => prev + 1);
                          }
                        }}
                        className={`${
                          users?.has_next
                            ? "bg-white hover:cursor-pointer shadow border border-slate-200"
                            : "bg-slate-400  text-white"
                        }  
                     rounded-xl py-1.5 px-3.5 `}
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        )}
      </div>
      {/* MobileView */}
      <div className="block sm:hidden">
        {usersLoading ? <ProductMobileSkeleton /> : <UserMobileTable />}
      </div>
    </div>
  );
}
