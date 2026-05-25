import { api } from "../../lib/api-client";
import type { AuthUser, UserRole } from "../../types/domain";
import type { AuthSession } from "./auth-storage";

export type LoginPayload = {
  email: string;
  password: string;
};

export type SignupPayload = LoginPayload & {
  name: string;
  role: Exclude<UserRole, "admin">;
};

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function pickString(source: JsonRecord, keys: string[]) {
  for (const key of keys) {
    const value = source[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return undefined;
}

function normalizeRole(value: unknown): UserRole {
  const role = typeof value === "string" ? value.toLowerCase() : "";
  if (role === "mentor" || role === "admin") return role;
  return "mentee";
}

function normalizeAuthSession(payload: unknown, fallback: { email: string; name?: string; role?: UserRole }): AuthSession {
  const root = isRecord(payload) ? payload : {};
  const session = isRecord(root.session) ? root.session : {};
  const userSource = isRecord(root.user) ? root.user : isRecord(root.account) ? root.account : isRecord(root.profile) ? root.profile : root;
  const accessToken = pickString(root, ["accessToken", "access_token", "token", "jwt"]) ?? pickString(session, ["accessToken", "access_token", "token", "jwt"]) ?? null;
  const email = pickString(userSource, ["email", "emailAddress"]) ?? fallback.email;
  const fallbackName = fallback.name ?? email.split("@")[0] ?? "Stride User";

  return {
    accessToken,
    user: {
      id: pickString(userSource, ["id", "_id", "userId", "uuid"]) ?? email,
      name: pickString(userSource, ["name", "fullName", "username"]) ?? fallbackName,
      email,
      role: normalizeRole(userSource.role ?? fallback.role),
    },
  };
}

export async function login(payload: LoginPayload) {
  const data = await api.post<unknown>("/auth/login", payload);
  return normalizeAuthSession(data, { email: payload.email });
}

export async function signup(payload: SignupPayload) {
  try {
    const data = await api.post<unknown>("/auth/signup", payload);
    return normalizeAuthSession(data, payload);
  } catch (error) {
    const data = await api.post<unknown>("/auth/register", payload);
    return normalizeAuthSession(data, payload);
  }
}

export async function logout() {
  try {
    await api.post<unknown>("/auth/logout", {});
  } catch {
    // Logout tetap membersihkan sesi lokal meskipun backend tidak menyediakan endpoint logout.
  }
}
