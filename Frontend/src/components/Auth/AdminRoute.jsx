import { useContext } from "react";
import NotFound from "../NotFound/NotFound";
import { AuthContext } from "../Context/AuthContext";

export default function AdminRoute({ children }) {
  const { userInfo, isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    return children;
  }
  if (!userInfo || userInfo.role !== "admin") {
    return <NotFound />;
  }
  return children;
}
