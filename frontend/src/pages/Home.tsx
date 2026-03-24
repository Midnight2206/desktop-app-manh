import { lazy, Suspense, useMemo, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { AlertTriangle, Database, PackageCheck, Workflow } from "lucide-react";
import { Button } from "../components/ui/Button";
import { useAppSelector } from "../hooks/redux";
import type { MachineStateKey } from "../features/bridge/bridgeTypes";

const HomeCharts = lazy(() => import("./HomeCharts"));

type HomeTab = "overview" | "auto";

function HomeTabButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
}) {
  return (
    <Button
      variant={active ? "primary" : "secondary"}
      size="sm"
      onClick={onClick}
      className="min-w-[7rem] rounded-full px-4"
    >
      {children}
    </Button>
  );
}

function DashboardCard({
  eyebrow,
  title,
  icon,
  children,
  className = "",
}: {
  eyebrow: string;
  title: string;
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`dashboard-card ${className}`}>
      <div className="dashboard-card-header">
        <div className="dashboard-card-icon">{icon}</div>
        <div className="min-w-0">
          <p className="dashboard-card-eyebrow">{eyebrow}</p>
          <h2 className="dashboard-card-title">{title}</h2>
        </div>
      </div>
      <div className="dashboard-card-body">{children}</div>
    </section>
  );
}

function MachineStateCard() {
  const machineStates = useAppSelector((state) => state.bridge.dashboard?.machineStates ?? []);
  const [activeKey, setActiveKey] = useState<MachineStateKey>("run");
  const totalMinutes = useMemo(
    () => machineStates.reduce((sum, item) => sum + item.minutes, 0),
    [machineStates],
  );
  const activeState = machineStates.find((item) => item.key === activeKey) ?? machineStates[0];
  const chartData = machineStates.map((item) => ({
    ...item,
    share: Number(((item.minutes / totalMinutes) * 100).toFixed(1)),
  }));
  const activeIndex = chartData.findIndex((item) => item.key === activeKey);
  const detailStyle = {
    "--machine-accent": activeState?.color ?? "var(--chart-idle)",
  } as CSSProperties;

  return (
    <DashboardCard
      eyebrow="Machine State"
      title="Runtime Distribution"
      icon={<Workflow className="h-6 w-6" />}
      className="dashboard-card-machine"
    >
      <div className="dashboard-machine-layout">
        <div className="dashboard-panel dashboard-chart-panel dashboard-machine-chart-shell">
          <Suspense fallback={<ChartFallback />}>
            <HomeCharts
              data={chartData}
              activeIndex={activeIndex}
              onSliceChange={(index: number) => {
                const nextState = chartData[index];
                if (nextState) setActiveKey(nextState.key);
              }}
              type="donut"
              height={264}
            />
          </Suspense>
          <div className="dashboard-machine-center">
            <span className="dashboard-machine-center-label">Total</span>
            <strong className="dashboard-machine-center-value">{totalMinutes}</strong>
            <span className="dashboard-machine-center-unit">min</span>
          </div>
        </div>

        <div className="dashboard-machine-side">
          <div className="dashboard-panel dashboard-machine-detail" style={detailStyle}>
            <div className="flex items-center gap-2.5">
              <span
                className="h-3.5 w-3.5 rounded-full"
                style={{ backgroundColor: activeState?.color }}
              />
              <p className="text-lg font-semibold text-[var(--ui-text-primary)]">
                {activeState?.label || "No state"}
              </p>
            </div>
            <p className="mt-2 text-sm leading-6 text-[var(--ui-text-secondary)]">
              {activeState?.detail || "Waiting for machine snapshot from bridge host."}
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <StatChip label="Minutes" value={`${activeState?.minutes ?? 0} min`} />
              <StatChip
                label="Share"
                value={
                  activeState && totalMinutes > 0
                    ? `${((activeState.minutes / totalMinutes) * 100).toFixed(1)}%`
                    : "0.0%"
                }
              />
            </div>
          </div>

          <div className="dashboard-panel dashboard-machine-legend-panel">
            <div className="dashboard-machine-legend-grid">
              {chartData.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveKey(item.key)}
                  onMouseEnter={() => setActiveKey(item.key)}
                  onFocus={() => setActiveKey(item.key)}
                  className={`dashboard-legend-item ${
                    activeKey === item.key ? "dashboard-legend-item-active" : ""
                  }`}
                  aria-pressed={activeKey === item.key}
                >
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-semibold">{item.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

function ProductionCard() {
  const productionStats = useAppSelector((state) => state.bridge.dashboard?.productionStats ?? []);
  return (
    <DashboardCard
      eyebrow="Production"
      title="UNITSN"
      icon={<PackageCheck className="h-6 w-6" />}
      className="dashboard-card-production"
    >
      <div className="dashboard-production-grid">
        {productionStats.map((item) => (
          <StatTile key={item.label} label={item.label} value={item.value} />
        ))}
      </div>
    </DashboardCard>
  );
}

function AlarmTrendCard() {
  const alarmTrend = useAppSelector((state) => state.bridge.dashboard?.alarmTrend ?? []);
  return (
    <DashboardCard
      eyebrow="Alarm Trend"
      title="Alarm Trend (Hour)"
      icon={<AlertTriangle className="h-6 w-6" />}
      className="dashboard-card-alarm"
    >
      <div className="dashboard-panel dashboard-chart-panel h-full">
        <Suspense fallback={<ChartFallback />}>
          <HomeCharts data={alarmTrend} type="bar" barSize={30} />
        </Suspense>
      </div>
    </DashboardCard>
  );
}

function SystemInfoCard() {
  const systemInfo = useAppSelector((state) => state.bridge.dashboard?.systemInfo ?? []);
  return (
    <DashboardCard
      eyebrow="System Info"
      title="Runtime Services"
      icon={<Database className="h-6 w-6" />}
      className="dashboard-card-system"
    >
      <div className="space-y-4">
        {systemInfo.map((item) => (
          <div key={item.label} className="dashboard-panel dashboard-info-row">
            <span className="text-sm font-medium text-[var(--ui-text-secondary)]">{item.label}</span>
            <span
              className={`text-sm font-semibold ${
                item.value === "Connected"
                  ? "text-[var(--chart-run)]"
                  : "text-[var(--ui-text-primary)]"
              }`}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="dashboard-tile">
      <div className="dashboard-tile-label">{label}</div>
      <div className="dashboard-tile-value">{value}</div>
    </div>
  );
}

function StatChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="dashboard-chip">
      <div className="dashboard-chip-label">{label}</div>
      <div className="dashboard-chip-value">{value}</div>
    </div>
  );
}

function ChartFallback() {
  return <div className="chart-fallback" />;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<HomeTab>("overview");
  const connectionMode = useAppSelector((state) => state.bridge.connectionMode);
  const connectionStatus = useAppSelector((state) => state.bridge.connectionStatus);
  const lastUpdatedAt = useAppSelector((state) => state.bridge.lastUpdatedAt);
  const connectionLabel =
    connectionStatus === "connected"
      ? `${connectionMode === "webview2" ? "WebView2 live" : "Mock live"}`
      : connectionStatus === "connecting"
        ? "Connecting..."
        : "Disconnected";

  return (
    <div className="dashboard-page flex h-full w-full flex-col">
      <div className="dashboard-hero">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="dashboard-hero-eyebrow">Home Dashboard</p>
            <h1 className="dashboard-hero-title">Machine Overview</h1>
            <p className="mt-1 text-xs font-medium text-[var(--ui-text-secondary)]">
              {connectionLabel}
              {lastUpdatedAt ? ` • ${new Date(lastUpdatedAt).toLocaleTimeString()}` : ""}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <HomeTabButton active={activeTab === "overview"} onClick={() => setActiveTab("overview")}>
              Overview
            </HomeTabButton>
            <HomeTabButton active={activeTab === "auto"} onClick={() => setActiveTab("auto")}>
              Auto
            </HomeTabButton>
          </div>
        </div>
      </div>

      {activeTab === "overview" ? (
        <div className="dashboard-grid mt-2.5 flex-1">
          <MachineStateCard />
          <ProductionCard />
          <AlarmTrendCard />
          <SystemInfoCard />
        </div>
      ) : (
        <section className="dashboard-empty mt-6 flex flex-1 flex-col items-center justify-center">
          <div className="dashboard-empty-icon">
            <Workflow className="h-8 w-8" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold text-[var(--ui-text-primary)]">Auto Tab</h2>
          <p className="mt-3 text-sm leading-6 text-[var(--ui-text-secondary)]">
            Khu vuc nay de trong de tiep tuc xay dung flow Auto o buoc sau.
          </p>
        </section>
      )}
    </div>
  );
}
