import { Navigate, Outlet } from "react-router";
import { jwtDecode } from "jwt-decode";

function ProtectedRoute() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login-form" />;
  }

  try {
    const decodedToken = jwtDecode(token);

    if (decodedToken.exp * 1000 < Date.now()) {
      localStorage.removeItem("token");
      return <Navigate to="/login-form" />;
    }
  } catch (error) {
    localStorage.removeItem("token");
    return <Navigate to="/login-form" />;
  }

  return <Outlet />;
}

export default ProtectedRoute;