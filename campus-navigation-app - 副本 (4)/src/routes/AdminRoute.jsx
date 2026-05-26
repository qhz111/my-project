import { Navigate } from "react-router-dom";
import { isAdmin } from "../auth/auth";

export default function AdminRoute({ children }) {
  if (!isAdmin()) {
    return <Navigate to="/map" />;
  }

  return children;
}