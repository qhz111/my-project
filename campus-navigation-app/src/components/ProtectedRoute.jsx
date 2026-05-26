import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../modules/auth/auth";

export default function ProtectedRoute({ children, role }) {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/map" replace />;
  }

  return children;
}