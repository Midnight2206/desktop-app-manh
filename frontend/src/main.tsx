import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App.tsx";
import BridgeProvider from "./components/BridgeProvider";
import { store } from "./store/store";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <BridgeProvider>
        <App />
      </BridgeProvider>
    </Provider>
  </StrictMode>,
);
