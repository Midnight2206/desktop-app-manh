import { useEffect, type ReactNode } from "react";
import { useAppDispatch } from "../hooks/redux";
import { webviewBridge } from "../features/bridge/webviewBridge";
import {
  bridgeConnecting,
  bridgeProcessStatusReceived,
  bridgeReady,
  bridgeSnapshotReceived,
} from "../store/slices/bridgeSlice";

export default function BridgeProvider({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(bridgeConnecting());
    webviewBridge.init();

    const unsubscribe = webviewBridge.subscribe((message) => {
      switch (message.type) {
        case "bridge.ready":
          dispatch(bridgeReady(message.payload));
          break;
        case "telemetry.snapshot":
          dispatch(bridgeSnapshotReceived(message.payload));
          break;
        case "process.statusChanged":
          dispatch(bridgeProcessStatusReceived(message.payload));
          break;
      }
    });

    void webviewBridge.request({ type: "telemetry.getSnapshot" });

    return () => {
      unsubscribe();
      webviewBridge.destroy();
    };
  }, [dispatch]);

  return <>{children}</>;
}
