import { Navigate, Outlet } from "react-router-dom";
import { getActiveUser } from "@/services/auth";

const ProtectedRoutes = () => {
  const activeUser = getActiveUser();

  if (!activeUser) {
    return <Navigate replace to="/login" />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
