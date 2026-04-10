import { createContext, useState, useEffect } from "react";
import api from "../Api/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [userInfo, setUserInfo] = useState({});
  const [token, setToken] = useState(localStorage.getItem("access_token"));
  const [users, setUsers] = useState([]);
  const [userPage, setUserPage] = useState(1);
  const [usersLoading, setUsersLoading] = useState(true);
  const [date, setDate] = useState({});
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem("access_token"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/auth/me");
        setUserInfo(res.data);
        if (res.data.created_at) {
          const [y, m, d] = res.data.created_at.split("T")[0].split("-");
          setDate({ year: y, month: m, day: d });
        }
        setIsAuthenticated(true);
      } catch (err) {
        console.error("Failed to fetch user info", err);
        if (err.response?.status === 401) {
          setUserInfo(null);
          setToken(null);
          localStorage.removeItem("access_token");
        }
      }

      if (token) {
        setUsersLoading(true);
        try {
          const response = await api.get("/auth/users", {
            params: { page: userPage },
          });
          setUsers(response.data.data);
          setUsersLoading(false);
        } catch (err) {
          console.error("Failed to fetch users", err);
        }
      }
    };
    fetchData();
  }, [userPage, token]);

  return (
    <AuthContext.Provider
      value={{
        userInfo,
        setUserInfo,
        token,
        setToken,
        date,
        users,
        setUserPage,
        isAuthenticated,
        usersLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
