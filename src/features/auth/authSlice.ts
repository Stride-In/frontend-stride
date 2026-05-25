import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AuthUser } from "../../types/domain";
import { readAuthSession, type AuthSession } from "./auth-storage";

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  status: "idle" | "loading" | "authenticated";
  error: string | null;
};

const storedSession = readAuthSession();

const initialState: AuthState = {
  user: storedSession?.user ?? null,
  accessToken: storedSession?.accessToken ?? null,
  status: storedSession?.user ? "authenticated" : "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStarted(state) {
      state.status = "loading";
      state.error = null;
    },
    authSucceeded(state, action: PayloadAction<AuthSession>) {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      state.status = "authenticated";
      state.error = null;
    },
    authFailed(state, action: PayloadAction<string>) {
      state.status = state.user ? "authenticated" : "idle";
      state.error = action.payload;
    },
    loggedOut(state) {
      state.user = null;
      state.accessToken = null;
      state.status = "idle";
      state.error = null;
    },
  },
});

export const { authFailed, authStarted, authSucceeded, loggedOut } = authSlice.actions;
export const authReducer = authSlice.reducer;
