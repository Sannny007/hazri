import { apiFetch } from "./client";


export type User = { id: string; name: string; email: string };
export type AuthResponse = { token: string; user: User };

export const registerRequest = (name: string, email: string, password: string) =>
  apiFetch<AuthResponse>('/auth/register', { method: "POST", body: { name, email, password } });



export const loginRequest = (email: string, password: string) =>
  apiFetch<AuthResponse>('/auth/login', { method: "POST", body: { email, password } });

export const meRequest = (token: string) => apiFetch<{ user: User }>('/auth/me', { token });

export const deleteAccountRequest = (token: string) =>
  apiFetch<Record<string, never>>("/auth/me", { method: "DELETE", token });