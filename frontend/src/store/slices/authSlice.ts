import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  loginRequest,
  logoutRequest,
  registerRequest,
  type LoginPayload,
  type RegisterPayload,
} from "../../features/auth/authApi";
import {
  clearAuthSession,
  readAuthSession,
  writeAuthSession,
  type AuthSession,
} from "../../utils/authSession";

type AuthState = {
  session: AuthSession | null;
  status: "idle" | "loading" | "authenticated";
  error: string | null;
};

const initialSession = readAuthSession();

const initialState: AuthState = {
  session: initialSession,
  status: initialSession ? "authenticated" : "idle",
  error: null,
};

export const login = createAsyncThunk<AuthSession, LoginPayload, { rejectValue: string }>(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      const session = await loginRequest(payload);
      writeAuthSession(session);
      return session;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Login failed.");
    }
  },
);

export const register = createAsyncThunk<AuthSession, RegisterPayload, { rejectValue: string }>(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      const session = await registerRequest(payload);
      writeAuthSession(session);
      return session;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : "Register failed.");
    }
  },
);

export const logout = createAsyncThunk("auth/logout", async () => {
  await logoutRequest();
  clearAuthSession();
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
    hydrateSession(state) {
      const session = readAuthSession();
      state.session = session;
      state.status = session ? "authenticated" : "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.session = action.payload;
        state.status = "authenticated";
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "idle";
        state.error = action.payload || "Login failed.";
      })
      .addCase(register.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.session = action.payload;
        state.status = "authenticated";
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.status = "idle";
        state.error = action.payload || "Register failed.";
      })
      .addCase(logout.fulfilled, (state) => {
        state.session = null;
        state.status = "idle";
        state.error = null;
      });
  },
});

export const { clearAuthError, hydrateSession } = authSlice.actions;
export default authSlice.reducer;
