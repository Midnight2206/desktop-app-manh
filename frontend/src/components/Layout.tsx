import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { hydrateSession, logout } from "../store/slices/authSlice";
import Header from "./Header.tsx";
import Sidebar from "./Sidebar";

export default function Layout() {
  const dispatch = useAppDispatch();
  const session = useAppSelector((state) => state.auth.session);
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const planName = "Operator";

  useEffect(() => {
    const cls = document.documentElement.classList;
    if (darkMode) {
      cls.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      cls.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    dispatch(hydrateSession());
  }, [dispatch]);

  const toggleTheme = () => setDarkMode((prev) => !prev);
  const hasSidebar = location.pathname !== "/";

  return (
    <div className="app-shell transition-colors duration-300">
      <div className="app-frame">
        <Header
          userName={session?.user.name || "Guest"}
          planName={session?.user.role === "admin" ? "Admin" : planName}
          darkMode={darkMode}
          onToggleTheme={toggleTheme}
          onLogout={() => {
            void dispatch(logout());
          }}
        />

        <div className="app-body">
          {hasSidebar ? <Sidebar /> : null}
          <main
            className={`app-main ${hasSidebar ? "app-main-with-sidebar" : "app-main-full"}`}
          >
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
