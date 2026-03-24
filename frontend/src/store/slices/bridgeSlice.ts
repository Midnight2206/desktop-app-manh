import { createSlice } from "@reduxjs/toolkit";
import type { BridgeDashboardSnapshot, BridgeConnectionStatus, ConnectionMode, ProcessStatus } from "../../features/bridge/bridgeTypes";

type BridgeState = {
  connectionStatus: BridgeConnectionStatus;
  connectionMode: ConnectionMode | null;
  connectedAt: string | null;
  dashboard: BridgeDashboardSnapshot | null;
  processStatus: ProcessStatus;
  lastUpdatedAt: string | null;
};

const initialState: BridgeState = {
  connectionStatus: "disconnected",
  connectionMode: null,
  connectedAt: null,
  dashboard: null,
  processStatus: "stopped",
  lastUpdatedAt: null,
};

const bridgeSlice = createSlice({
  name: "bridge",
  initialState,
  reducers: {
    bridgeConnecting(state) {
      state.connectionStatus = "connecting";
    },
    bridgeReady(
      state,
      action: {
        payload: {
          mode: ConnectionMode;
          connectedAt: string;
        };
      },
    ) {
      state.connectionStatus = "connected";
      state.connectionMode = action.payload.mode;
      state.connectedAt = action.payload.connectedAt;
    },
    bridgeSnapshotReceived(state, action: { payload: BridgeDashboardSnapshot }) {
      state.dashboard = action.payload;
      state.processStatus = action.payload.processStatus;
      state.lastUpdatedAt = action.payload.updatedAt;
    },
    bridgeProcessStatusReceived(
      state,
      action: {
        payload: {
          status: ProcessStatus;
          updatedAt: string;
        };
      },
    ) {
      state.processStatus = action.payload.status;
      state.lastUpdatedAt = action.payload.updatedAt;
      if (state.dashboard) {
        state.dashboard.processStatus = action.payload.status;
        state.dashboard.updatedAt = action.payload.updatedAt;
      }
    },
  },
});

export const {
  bridgeConnecting,
  bridgeReady,
  bridgeSnapshotReceived,
  bridgeProcessStatusReceived,
} = bridgeSlice.actions;

export default bridgeSlice.reducer;
