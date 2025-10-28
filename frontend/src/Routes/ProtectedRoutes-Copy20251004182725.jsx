import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoutes = ({ allowedRoles }) => {
  const { user, token } = useSelector((state) => state.auth);

  // Agar login nahi hai to login page pe redirect
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Agar role match nahi karta
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />;
  }

  // Agar sab ok hai
  return <Outlet />;
};

export default ProtectedRoutes;
