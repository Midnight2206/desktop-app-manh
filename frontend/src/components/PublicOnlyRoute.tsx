import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../hooks/redux";

export default function PublicOnlyRoute() {
  const session = useAppSelector((state) => state.auth.session);

  if (session) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
