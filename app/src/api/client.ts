import { API_URL } from "../config";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type Options = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  token?: string | null;
};

export async function apiFetch<T>(
  path: string,
  { method = "GET", body, token }: Options = {},
): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Cannot reach the server, Check your wifi.", 0);
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok)
    throw new ApiError(data.error ?? "Something went wrong", res.status);
  return data as T;
}

export const wakeServer = () => {
  fetch(`${API_URL}/health`).catch(() => {});
};

export async function getServerTime(): Promise<Date | null> {
  try {
    const res = await fetch(`${API_URL}/health`);
    const header = res.headers.get("date");
    return header ? new Date(header) : null;
  } catch {
    return null;
  }
}
