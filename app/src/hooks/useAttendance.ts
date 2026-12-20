import { useCallback, useEffect, useMemo, useState } from "react";
import { DayRecord, getRange, getStats, markDay, Stats, Status, unmarkDay } from "../api/attendance";
import { useAuth } from "../context/AuthContext";
import { lastNDays, todayString } from "../lib/date";

const RECENT_DAYS = 7;
export type RecentItem = { date: string; status: Status | null }; // null = not marked

export function useAttendance() {
  const { token } = useAuth();
  const today = todayString();
  const [stats, setStats] = useState<Stats | null>(null); // null until the first load finishes
  const [records, setRecords] = useState<DayRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false); // true while a tap is being saved

  // Fetch stats and the last 7 days together
  const load = useCallback(async () => {
    if (!token) return;
    const days = lastNDays(RECENT_DAYS);
    try {
      const [s, range] = await Promise.all([getStats(token), getRange(token, days[days.length - 1], today)]);
      setStats(s);
      setRecords(range.items);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
  }, [token, today]);

  useEffect(() => {
    load();
  }, [load]); // runs once when Home opens

  // Last 7 days, newest first, with null for days that are not marked
  const recent: RecentItem[] = useMemo(() => {
    const byDate = new Map<string, Status>(records.map((r) => [r.date, r.status] as [string, Status]));
    return lastNDays(RECENT_DAYS).map((date) => ({ date, status: byDate.get(date) ?? null }));
  }, [records, today]);

  const todayStatus = recent[0]?.status ?? null; // recent[0] is always today

  // Tap a status to set it. Tap the same status again to clear it.
  const toggle = async (status: Status) => {
    if (!token || busy) return;
    setBusy(true);
    try {
      if (todayStatus === status) await unmarkDay(token, today);
      else await markDay(token, today, status);
      await load(); // refresh so the numbers always come from the server
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return { stats, todayStatus, recent, today, error, busy, toggle };
}