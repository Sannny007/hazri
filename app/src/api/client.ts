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

const TIMEOUT_MS = 60_000;

export async function apiFetch<T>(
  path: string,
  { method = "GET", body, token }: Options = {},
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    let res: Response;
    try {
      res = await fetch(`${API_URL}${path}`, {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        signal: controller.signal,
      });
    } catch {
      throw new ApiError(
        controller.signal.aborted
          ? "The server is taking too long to answer. It may be waking up, so please try again in a minute."
          : "Cannot reach the server. Check your internet.",
        0,
      );
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok)
      throw new ApiError(data.error ?? "Something went wrong", res.status);
    return data as T;
  } finally {
    clearTimeout(timer);
  }
}

export const wakeServer = () => {
  fetch(`${API_URL}/health`).catch(() => {});
};

export async function getServerTime(): Promise<Date | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15_000);
  try {
    const res = await fetch(`${API_URL}/health`, { signal: controller.signal });
    const header = res.headers.get("date");
    return header ? new Date(header) : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
