type ApiSuccess<T> = {
  success: true;
  data: T;
};

type ApiFailure = {
  success: false;
  message: string;
};

type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3000/api/v1";

async function request<T>(path: string, options: RequestInit = {}) {
  const accessToken = sessionStorage.getItem("stride_access_token");
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error("Tidak bisa terhubung ke backend Stride. Pastikan server backend aktif dan endpoint API bisa diakses.");
  }

  const payload = (await response.json().catch(() => ({
    success: false,
    message: "Response API tidak valid.",
  }))) as ApiResponse<T>;

  if (!response.ok || !payload.success) {
    throw new Error(payload.success ? "Request gagal." : payload.message);
  }

  return payload.data;
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, {
      method: "POST",
      body: JSON.stringify(body),
    }),
  patch: <T>(path: string, body: unknown) =>
    request<T>(path, {
      method: "PATCH",
      body: JSON.stringify(body),
    }),
};
