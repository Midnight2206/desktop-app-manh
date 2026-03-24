type AuthUser = {
  id: string | number;
  name: string;
  email: string;
  role: "admin" | "operator";
};

export type AuthSession = {
  accessToken: string;
  user: AuthUser;
};

const AUTH_SESSION_KEY = "desktop-app-auth-session";
const REMEMBERED_EMAIL_KEY = "desktop-app-remembered-email";

let memorySession: AuthSession | null = null;

function canUseSessionStorage() {
  return typeof window !== "undefined" && typeof window.sessionStorage !== "undefined";
}

export function readAuthSession(): AuthSession | null {
  if (memorySession) return memorySession;
  if (!canUseSessionStorage()) return null;

  const raw = window.sessionStorage.getItem(AUTH_SESSION_KEY);
  if (!raw) return null;

  try {
    const session = JSON.parse(raw) as AuthSession;
    memorySession = session;
    return session;
  } catch {
    window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    return null;
  }
}

export function writeAuthSession(session: AuthSession) {
  memorySession = session;
  if (!canUseSessionStorage()) return;
  window.sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
}

export function clearAuthSession() {
  memorySession = null;
  if (!canUseSessionStorage()) return;
  window.sessionStorage.removeItem(AUTH_SESSION_KEY);
}

export function readRememberedEmail() {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(REMEMBERED_EMAIL_KEY) || "";
}

export function writeRememberedEmail(email: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(REMEMBERED_EMAIL_KEY, email);
}

export function clearRememberedEmail() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
}
