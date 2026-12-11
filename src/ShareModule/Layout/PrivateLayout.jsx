import { Navigate, Outlet } from "react-router-dom";

function PrivateLayout() {
  const token =
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  return token ? <Outlet /> : <Navigate to="/signin" replace />;
}

export default PrivateLayout;