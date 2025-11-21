import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoutes() {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  // Optional: while checking login state
  if (loading) return <div>Loading...</div>;

  // If not logged in → redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If logged in → show protected page
  return <Outlet />;
}
