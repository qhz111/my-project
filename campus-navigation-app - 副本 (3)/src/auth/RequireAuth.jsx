import { useAuthStore } from "../store/authStore";
import { Navigate } from "react-router-dom";

export default function RequireAuth({ children, adminOnly = false }) {
  const user = useAuthStore((s) => s.user);

  if (!user) return <Navigate to="/login" replace />;

  if (adminOnly && user.role !== "admin")
    return <Navigate to="/" replace />;

  return children;
}