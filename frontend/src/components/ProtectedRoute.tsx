import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAppSelector } from "../hooks/redux";

export default function ProtectedRoute({
  allowedRoles,
}: {
  allowedRoles?: Array<"admin" | "operator">;
}) {
  const location = useLocation();
  const session = useAppSelector((state) => state.auth.session);

  if (!session) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}${location.hash}` }}
      />
    );
  }

  if (allowedRoles && !allowedRoles.includes(session.user.role)) {
    return <Navigate to="/" replace state={{ deniedFrom: location.pathname }} />;
  }

  return <Outlet />;
}
