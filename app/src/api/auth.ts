import { apiFetch } from "./client";

export type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
};
export type AuthResponse = { token: string; user: User };

const post = <T>(path: string, body: unknown) =>
  apiFetch<T>(path, { method: "POST", body });

export const registerRequest = (
  name: string,
  email: string,
  password: string,
) =>
  post<{ needsVerification: boolean; email: string }>("/auth/register", {
    name,
    email,
    password,
  });

export const loginRequest = (email: string, password: string) =>
  post<AuthResponse>("/auth/login", { email, password });
export const verifyEmailRequest = (email: string, code: string) =>
  post<AuthResponse>("/auth/verify-email", { email, code });
export const resendCodeRequest = (email: string) =>
  post<{ ok: boolean }>("/auth/resend-code", { email });
export const forgotPasswordRequest = (email: string) =>
  post<{ ok: boolean }>("/auth/forgot-password", { email });
export const resetPasswordRequest = (
  email: string,
  code: string,
  password: string,
) => post<AuthResponse>("/auth/reset-password", { email, code, password });
export const googleRequest = (idToken: string) =>
  post<AuthResponse>("/auth/google", { idToken });

export const meRequest = (token: string) =>
  apiFetch<{ user: User }>("/auth/me", { token });

export const updateAvatarRequest = (token: string, image: string) =>
  apiFetch<{ ok: boolean }>("/auth/avatar", {
    method: "PUT",
    body: { image },
    token,
  });
export const removeAvatarRequest = (token: string) =>
  apiFetch<Record<string, never>>("/auth/avatar", { method: "DELETE", token });
export const deleteAccountRequest = (token: string) =>
  apiFetch<Record<string, never>>("/auth/me", { method: "DELETE", token });
