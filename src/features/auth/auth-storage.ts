import type { AuthUser } from "../../types/domain";

const TOKEN_KEY = "stride_access_token";
const USER_KEY = "stride_auth_user";

export type AuthSession = {
  user: AuthUser;
  accessToken: string | null;
};

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.sessionStorage !== "undefined";
}

export function readAuthSession(): AuthSession | null {
  if (!canUseStorage()) return null;

  const rawUser = window.sessionStorage.getItem(USER_KEY);
  if (!rawUser) return null;

  try {
    return {
      user: JSON.parse(rawUser) as AuthUser,
      accessToken: window.sessionStorage.getItem(TOKEN_KEY),
    };
  } catch {
    clearAuthSession();
    return null;
  }
}

export function saveAuthSession(session: AuthSession) {
  if (!canUseStorage()) return;

  window.sessionStorage.setItem(USER_KEY, JSON.stringify(session.user));
  if (session.accessToken) {
    window.sessionStorage.setItem(TOKEN_KEY, session.accessToken);
  } else {
    window.sessionStorage.removeItem(TOKEN_KEY);
  }
}

export function clearAuthSession() {
  if (!canUseStorage()) return;

  window.sessionStorage.removeItem(USER_KEY);
  window.sessionStorage.removeItem(TOKEN_KEY);
}
