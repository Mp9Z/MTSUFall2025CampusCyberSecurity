import { Navigate, useLocation } from "react-router-dom";

// Minimal check: looks for "auth_user" in localStorage
function isLoggedIn() {
  try { return !!JSON.parse(localStorage.getItem("auth_user") || "null"); }
  catch { return false; }
}

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  if (!isLoggedIn()) {
    return <Navigate to="/auth" replace state={{ from: location }} />;
  }
  return children;
}
