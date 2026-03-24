import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slices/counterSlice";
import authReducer from "./slices/authSlice";
import bridgeReducer from "./slices/bridgeSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    bridge: bridgeReducer,
    counter: counterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
