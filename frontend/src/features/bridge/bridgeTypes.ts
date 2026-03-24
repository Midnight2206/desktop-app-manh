export type MachineStateKey = "run" | "idle" | "alarm";
export type ProcessStatus = "playing" | "paused" | "stopped";
export type ConnectionMode = "webview2" | "mock";
export type BridgeConnectionStatus = "disconnected" | "connecting" | "connected";

export type MachineStateDatum = {
  key: MachineStateKey;
  label: string;
  minutes: number;
  color: string;
  detail: string;
};

export type ProductionDatum = {
  label: string;
  value: string;
};

export type AlarmTrendDatum = {
  hour: string;
  logs: number;
};

export type SystemInfoDatum = {
  label: string;
  value: string;
};

export type BridgeDashboardSnapshot = {
  machineStates: MachineStateDatum[];
  productionStats: ProductionDatum[];
  alarmTrend: AlarmTrendDatum[];
  systemInfo: SystemInfoDatum[];
  processStatus: ProcessStatus;
  updatedAt: string;
};

export type BridgeAuthUser = {
  id: string | number;
  name: string;
  email: string;
  role: "admin" | "operator";
};

export type BridgeAuthSession = {
  accessToken: string;
  user: BridgeAuthUser;
};

export type HostToAppMessage =
  | {
      type: "bridge.ready";
      payload: {
        mode: ConnectionMode;
        connectedAt: string;
      };
    }
  | {
      type: "telemetry.snapshot";
      payload: BridgeDashboardSnapshot;
    }
  | {
      type: "process.statusChanged";
      payload: {
        status: ProcessStatus;
        updatedAt: string;
      };
    };

export type AppToHostRequest =
  | {
      type: "bridge.handshake";
      payload?: undefined;
    }
  | {
      type: "telemetry.getSnapshot";
      payload?: undefined;
    }
  | {
      type: "process.control";
      payload: {
        action: "play" | "pause" | "stop";
      };
    }
  | {
      type: "auth.login";
      payload: {
        email: string;
        password: string;
      };
    }
  | {
      type: "auth.register";
      payload: {
        fullName: string;
        email: string;
        password: string;
      };
    }
  | {
      type: "auth.logout";
      payload?: undefined;
    };
