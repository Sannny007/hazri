import { apiFetch } from "./client";

export type Status = "present" | "absent" | "halfday" | "holiday" | "leave";
export type DayRecord = { date: string; status: Status };


export const getRange = (token: string, from: string, to: string) =>
  apiFetch<{ items: DayRecord[] }>(`/attendance?from=${from}&to=${to}`, { token });


export const markDay = (token: string, date: string, status: Status) =>
  apiFetch<DayRecord>(`/attendance/${date}`, { method: "PUT", body: { status }, token });

export const unmarkDay = (token: string, date: string) =>
  apiFetch<Record<string, never>>(`/attendance/${date}`, { method: "DELETE", token });