import { useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Bell,
  Cpu,
  Settings2,
  User,
  Award,
  Play,
  Pause,
  Square,
  Sun,
  Moon,
  LogOut,
} from "lucide-react";
import { Button } from "./ui/Button";
import { Tabs } from "./ui/Tabs";
import { useAppSelector } from "../hooks/redux";
import { webviewBridge } from "../features/bridge/webviewBridge";
import type { ProcessStatus } from "../features/bridge/bridgeTypes";

type HeaderProps = {
  userName: string;
  planName: string;
  darkMode: boolean;
  onToggleTheme: () => void;
  onLogout: () => void;
};

const statusConfig: Record<
  ProcessStatus,
  {
    label: string;
  }
> = {
  playing: {
    label: "Running process A",
  },
  paused: {
    label: "Paused process A",
  },
  stopped: {
    label: "Stopped process A",
  },
};

export default function Header({
  userName,
  planName,
  darkMode,
  onToggleTheme,
  onLogout,
}: HeaderProps) {
  const nav = useMemo(
    () => [
      { id: "/", label: "Home", icon: Home },
      { id: "/alarm", label: "Alarm", icon: Bell },
      { id: "/status", label: "Current", icon: Cpu },
      { id: "/settings", label: "Settings", icon: Settings2 },
    ],
    [],
  );

  const status = useAppSelector((state) => state.bridge.processStatus);
  const connectionMode = useAppSelector((state) => state.bridge.connectionMode);
  const userRole = useAppSelector((state) => state.auth.session?.user.role);
  const currentStatus = statusConfig[status];

  const location = useLocation();
  const navigate = useNavigate();

  const activeTab = useMemo(
    () => location.pathname || "/",
    [location.pathname],
  );
  const handleTabChange = useCallback(
    (id: string) => {
      if (activeTab !== id) navigate(id);
    },
    [activeTab, navigate],
  );

  const sendProcessControl = useCallback(async (action: "play" | "pause" | "stop") => {
    await webviewBridge.request({
      type: "process.control",
      payload: {
        action,
      },
    });
  }, []);

  const handlePlay = useCallback(() => {
    void sendProcessControl("play");
  }, [sendProcessControl]);
  const handlePause = useCallback(() => {
    void sendProcessControl("pause");
  }, [sendProcessControl]);
  const handleStop = useCallback(() => {
    void sendProcessControl("stop");
  }, [sendProcessControl]);

  return (
    <header className="header">
      <div className="w-full max-w-350 mx-auto px-6">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
          <div className="header-nav w-full rounded-2xl p-3 xl:max-w-[31rem] xl:flex-[1.05]">
            <Tabs items={nav} activeId={activeTab} onChange={handleTabChange} />
          </div>

          <div className="header-panel w-full rounded-2xl xl:flex-[1.45]">
            <div className="process-simple min-w-0 flex-1" data-status={status}>
              <div className="process-simple-head">
                <span className="process-simple-label">Process</span>
                <span className="process-simple-status">{currentStatus.label}</span>
              </div>
              <div className="process-bar">
                <div className="process-fill" />
                <div className="process-sheen" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:flex-nowrap lg:justify-end">
              <Button
                variant="success"
                size="md"
                onClick={handlePlay}
                disabled={status === "playing"}
                className="min-w-[6.5rem] flex-1 sm:flex-none"
              >
                <Play className="w-4 h-4" />
                Play
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={handlePause}
                disabled={status !== "playing"}
                className="min-w-[6.5rem] flex-1 sm:flex-none"
              >
                <Pause className="w-4 h-4" />
                Pause
              </Button>
              <Button
                variant="danger"
                size="md"
                onClick={handleStop}
                disabled={status === "stopped"}
                className="min-w-[6.5rem] flex-1 sm:flex-none"
              >
                <Square className="w-4 h-4" />
                Stop
              </Button>
            </div>
          </div>

          <div className="header-actions w-full rounded-2xl px-4 xl:max-w-[22rem] xl:flex-[0.95]">
            <div className="min-w-0 flex-1 text-left text-sm">
              <div className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <User className="w-4 h-4" />
                <span className="truncate">{userName}</span>
              </div>
              <div className="text-slate-500 dark:text-slate-300 flex items-center gap-2">
                <Award className="w-4 h-4" />
                {connectionMode === "webview2" ? "WebView2 live" : `Plan: ${planName}`}
              </div>
              {userRole ? (
                <div className="mt-1 inline-flex rounded-full border border-slate-300/70 bg-white/70 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-600 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-300">
                  {userRole}
                </div>
              ) : null}
            </div>

            <div className="flex w-full flex-col gap-2 sm:w-auto sm:min-w-[11rem]">
              <Button
                variant="secondary"
                size="md"
                onClick={onToggleTheme}
                className="w-full justify-between rounded-full px-2.5"
                aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                      darkMode
                        ? "border-slate-700 bg-slate-900 text-cyan-200"
                        : "border-amber-200 bg-amber-50 text-amber-500"
                    }`}
                  >
                    {darkMode ? (
                      <Sun className="h-4 w-4" />
                    ) : (
                      <Moon className="h-4 w-4" />
                    )}
                  </span>
                  <span className="text-sm">{darkMode ? "Light mode" : "Dark mode"}</span>
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.22em] ${
                    darkMode
                      ? "bg-cyan-400/15 text-cyan-200"
                      : "bg-amber-400/20 text-amber-700"
                  }`}
                >
                  {darkMode ? "DAY" : "NIGHT"}
                </span>
              </Button>

              <Button
                variant="secondary"
                size="sm"
                onClick={onLogout}
                className="w-full justify-center rounded-full"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
