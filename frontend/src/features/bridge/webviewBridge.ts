import type {
  AppToHostRequest,
  BridgeAuthSession,
  BridgeDashboardSnapshot,
  HostToAppMessage,
  ProcessStatus,
} from "./bridgeTypes";

declare global {
  interface Window {
    chrome?: {
      webview?: {
        postMessage: (message: unknown) => void;
        addEventListener: (
          type: "message",
          listener: (event: { data: HostToAppMessage }) => void,
        ) => void;
        removeEventListener: (
          type: "message",
          listener: (event: { data: HostToAppMessage }) => void,
        ) => void;
      };
    };
  }
}

type BridgeListener = (message: HostToAppMessage) => void;
type PendingResolver = {
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
};

type WebViewEnvelope = {
  requestId: string;
  type: AppToHostRequest["type"];
  payload?: AppToHostRequest["payload"];
};

const BRIDGE_LATENCY_MS = 220;
const MOCK_DB_KEY = "desktop-app-mock-users";

type MockUserRecord = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "admin" | "operator";
};

const defaultMockUsers: MockUserRecord[] = [
  {
    id: "operator-01",
    name: "Khanh Quynh",
    email: "operator@factory.local",
    password: "123456",
    role: "operator",
  },
  {
    id: "admin-01",
    name: "Factory Admin",
    email: "admin@factory.local",
    password: "admin123",
    role: "admin",
  },
];

function readMockUsers() {
  if (typeof window === "undefined") return defaultMockUsers;

  const raw = window.localStorage.getItem(MOCK_DB_KEY);
  if (!raw) {
    window.localStorage.setItem(MOCK_DB_KEY, JSON.stringify(defaultMockUsers));
    return defaultMockUsers;
  }

  try {
    const parsed = JSON.parse(raw) as MockUserRecord[];
    return parsed.length > 0 ? parsed : defaultMockUsers;
  } catch {
    window.localStorage.setItem(MOCK_DB_KEY, JSON.stringify(defaultMockUsers));
    return defaultMockUsers;
  }
}

function writeMockUsers(users: MockUserRecord[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(MOCK_DB_KEY, JSON.stringify(users));
}

const createMachineStates = (runMinutes: number, idleMinutes: number, alarmMinutes: number) => [
  {
    key: "run" as const,
    label: "Run",
    minutes: runMinutes,
    color: "var(--chart-run)",
    detail: "Machine is producing normally with stable cycle performance.",
  },
  {
    key: "idle" as const,
    label: "Idle",
    minutes: idleMinutes,
    color: "var(--chart-idle)",
    detail: "Machine is waiting for material, operator action, or next cycle.",
  },
  {
    key: "alarm" as const,
    label: "Alarm",
    minutes: alarmMinutes,
    color: "var(--chart-alarm)",
    detail: "Machine is blocked by active alarms that need intervention.",
  },
];

const createAlarmTrend = (base: number) =>
  ["07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00"].map((hour, index) => ({
    hour,
    logs: Math.max(0, Math.round(base + Math.sin(index * 1.15) * 2 + (index % 3))),
  }));

function createSnapshot(status: ProcessStatus, tick: number): BridgeDashboardSnapshot {
  const runMinutes = 498 + (tick % 18) + (status === "playing" ? 12 : 0);
  const idleMinutes = 176 + ((tick * 2) % 10) + (status === "paused" ? 12 : 0);
  const alarmMinutes = 32 + ((tick + 1) % 8) + (status === "stopped" ? 8 : 0);

  const output = 1214 + tick * 4 + (status === "playing" ? 12 : 0);
  const input = output + 60 + (tick % 10);
  const pass = Math.max(0, output - 64 - (status === "stopped" ? 8 : 0));
  const fail = Math.max(12, output - pass);
  const yieldValue = ((pass / Math.max(output, 1)) * 100).toFixed(1);
  const uph = status === "playing" ? 156 + (tick % 4) : status === "paused" ? 102 : 68;
  const ct = status === "playing" ? "22.9s" : status === "paused" ? "28.1s" : "34.7s";

  return {
    machineStates: createMachineStates(runMinutes, idleMinutes, alarmMinutes),
    productionStats: [
      { label: "Input / Output", value: `${input.toLocaleString()} / ${output.toLocaleString()}` },
      { label: "Yield", value: `${yieldValue}%` },
      { label: "Pass / Fail", value: `${pass.toLocaleString()} / ${fail.toLocaleString()}` },
      { label: "UPH", value: String(uph) },
      { label: "CT", value: ct },
    ],
    alarmTrend: createAlarmTrend(status === "stopped" ? 4 : status === "paused" ? 3 : 2),
    systemInfo: [
      { label: "Software Version", value: "v2.4.18" },
      { label: "Machine Id", value: "MC-LINE07-AX21" },
      { label: "Database", value: tick % 6 === 0 && status === "stopped" ? "Disconnected" : "Connected" },
    ],
    processStatus: status,
    updatedAt: new Date().toISOString(),
  };
}

class MockHost {
  private listeners = new Set<BridgeListener>();
  private intervalId: number | null = null;
  private tick = 0;
  private processStatus: ProcessStatus = "stopped";
  private users = readMockUsers();

  start() {
    this.emit({
      type: "bridge.ready",
      payload: {
        mode: "mock",
        connectedAt: new Date().toISOString(),
      },
    });
    this.emitSnapshot();
    if (this.intervalId) return;
    this.intervalId = window.setInterval(() => {
      this.tick += 1;
      this.emitSnapshot();
    }, 2500);
  }

  stop() {
    if (!this.intervalId) return;
    window.clearInterval(this.intervalId);
    this.intervalId = null;
  }

  subscribe(listener: BridgeListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  async handleRequest(request: AppToHostRequest) {
    await new Promise((resolve) => window.setTimeout(resolve, BRIDGE_LATENCY_MS));

    switch (request.type) {
      case "bridge.handshake":
        this.start();
        return {
          mode: "mock",
          connectedAt: new Date().toISOString(),
        };
      case "telemetry.getSnapshot": {
        const snapshot = createSnapshot(this.processStatus, this.tick);
        this.emit({
          type: "telemetry.snapshot",
          payload: snapshot,
        });
        return snapshot;
      }
      case "process.control": {
        const nextStatus =
          request.payload.action === "play"
            ? "playing"
            : request.payload.action === "pause"
              ? "paused"
              : "stopped";
        this.processStatus = nextStatus;
        const updatedAt = new Date().toISOString();
        this.emit({
          type: "process.statusChanged",
          payload: {
            status: nextStatus,
            updatedAt,
          },
        });
        this.emitSnapshot();
        return {
          accepted: true,
          status: nextStatus,
          updatedAt,
        };
      }
      case "auth.login": {
        const matchedUser = this.users.find(
          (user) =>
            user.email.toLowerCase() === request.payload.email.trim().toLowerCase() &&
            user.password === request.payload.password,
        );

        if (!matchedUser) {
          throw new Error("Email or password is incorrect.");
        }

        const session: BridgeAuthSession = {
          accessToken: `mock-webview2-token-${matchedUser.id}`,
          user: {
            id: matchedUser.id,
            name: matchedUser.name,
            email: matchedUser.email,
            role: matchedUser.role,
          },
        };
        return session;
      }
      case "auth.register": {
        const email = request.payload.email.trim().toLowerCase();
        const fullName = request.payload.fullName.trim();

        const existedUser = this.users.find((user) => user.email.toLowerCase() === email);
        if (existedUser) {
          throw new Error("Email already exists.");
        }

        const nextUser: MockUserRecord = {
          id: `operator-${this.users.length + 1}`,
          name: fullName,
          email,
          password: request.payload.password,
          role: "operator",
        };

        this.users = [...this.users, nextUser];
        writeMockUsers(this.users);

        const session: BridgeAuthSession = {
          accessToken: `mock-webview2-token-${nextUser.id}`,
          user: {
            id: nextUser.id,
            name: nextUser.name,
            email: nextUser.email,
            role: nextUser.role,
          },
        };
        return session;
      }
      case "auth.logout":
        return { success: true };
      default:
        return null;
    }
  }

  private emitSnapshot() {
    this.emit({
      type: "telemetry.snapshot",
      payload: createSnapshot(this.processStatus, this.tick),
    });
  }

  private emit(message: HostToAppMessage) {
    this.listeners.forEach((listener) => listener(message));
  }
}

class WebViewBridge {
  private listeners = new Set<BridgeListener>();
  private initialized = false;
  private requestId = 0;
  private pending = new Map<string, PendingResolver>();
  private readonly mockHost = typeof window !== "undefined" ? new MockHost() : null;
  private readonly webview = typeof window !== "undefined" ? window.chrome?.webview : undefined;

  init() {
    if (this.initialized) return;
    this.initialized = true;

    if (this.webview) {
      this.webview.addEventListener("message", this.handleWebViewMessage);
      void this.request({ type: "bridge.handshake" });
      return;
    }

    if (this.mockHost) {
      this.mockHost.subscribe((message) => {
        this.emit(message);
      });
      void this.request({ type: "bridge.handshake" });
    }
  }

  destroy() {
    if (this.webview) {
      this.webview.removeEventListener("message", this.handleWebViewMessage);
    }
    this.mockHost?.stop();
    this.initialized = false;
  }

  subscribe(listener: BridgeListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  isWebViewAvailable() {
    return Boolean(this.webview);
  }

  async request<TRequest extends AppToHostRequest, TResponse = unknown>(request: TRequest): Promise<TResponse> {
    if (this.webview) {
      return await this.requestViaWebView<TRequest, TResponse>(request);
    }

    if (!this.mockHost) {
      throw new Error("Bridge host is not available.");
    }

    return (await this.mockHost.handleRequest(request)) as TResponse;
  }

  private async requestViaWebView<TRequest extends AppToHostRequest, TResponse>(request: TRequest) {
    const requestId = this.createRequestId();

    return await new Promise<TResponse>((resolve, reject) => {
      this.pending.set(requestId, {
        resolve: resolve as (value: unknown) => void,
        reject,
      });

      const envelope: WebViewEnvelope = {
        requestId,
        type: request.type,
        payload: request.payload,
      };

      this.webview?.postMessage(envelope);

      window.setTimeout(() => {
        if (!this.pending.has(requestId)) return;
        this.pending.delete(requestId);
        reject(new Error(`Bridge request timed out: ${request.type}`));
      }, 5000);
    });
  }

  private readonly handleWebViewMessage = (event: { data: unknown }) => {
    const data = event.data as
      | HostToAppMessage
      | {
          requestId?: string;
          success?: boolean;
          data?: unknown;
          error?: string | null;
        };

    if (typeof data === "object" && data !== null && "requestId" in data && data.requestId) {
      const pending = this.pending.get(data.requestId);
      if (!pending) return;

      this.pending.delete(data.requestId);
      if (data.success === false) {
        pending.reject(new Error(data.error || "Bridge request failed."));
        return;
      }

      pending.resolve(data.data);
      return;
    }

    this.emit(data as HostToAppMessage);
  };

  private emit(message: HostToAppMessage) {
    this.listeners.forEach((listener) => listener(message));
  }

  private createRequestId() {
    this.requestId += 1;
    return `bridge-request-${this.requestId}`;
  }
}

export const webviewBridge = new WebViewBridge();
