import { apiClient } from "../../utils/apiClient";
import { webviewBridge } from "../bridge/webviewBridge";
import type { AuthSession } from "../../utils/authSession";

type ApiEnvelope<T> = {
  data: T | null;
  error: string | null;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  fullName: string;
  email: string;
  password: string;
};

export async function loginRequest(payload: LoginPayload) {
  if (webviewBridge.isWebViewAvailable() || typeof window !== "undefined") {
    return (await webviewBridge.request({
      type: "auth.login",
      payload,
    })) as AuthSession;
  }

  const response = await apiClient.post<ApiEnvelope<AuthSession>>("/api/auth/login", payload);

  if (response.data.error || !response.data.data) {
    throw new Error(response.data.error || "Login failed.");
  }

  return response.data.data;
}

export async function registerRequest(payload: RegisterPayload) {
  if (webviewBridge.isWebViewAvailable() || typeof window !== "undefined") {
    return (await webviewBridge.request({
      type: "auth.register",
      payload,
    })) as AuthSession;
  }

  const response = await apiClient.post<ApiEnvelope<AuthSession>>("/api/auth/register", payload);

  if (response.data.error || !response.data.data) {
    throw new Error(response.data.error || "Register failed.");
  }

  return response.data.data;
}

export async function logoutRequest() {
  if (webviewBridge.isWebViewAvailable() || typeof window !== "undefined") {
    await webviewBridge.request({
      type: "auth.logout",
    });
    return;
  }

  try {
    await apiClient.post<ApiEnvelope<null>>("/api/auth/logout");
  } catch {
    // Logout should still clear local session even if the API is unreachable.
  }
}
