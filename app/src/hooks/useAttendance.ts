import { useCallback, useEffect, useState } from "react";
import { getRange, getStats, markDay, Stats, Status, unmarkDay } from "../api/attendance";
import { useAuth } from "../context/AuthContext";
import { todayString } from "../lib/date";

export function useAttendance() {
  const { token } = useAuth();
  const today = todayString();
  const [stats, setStats] = useState<Stats | null>(null);
  const [todayStatus, setTodayStatus] = useState<Status | null>(null); 
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!token) return;
    try {
      const [s, range] = await Promise.all([getStats(token), getRange(token, today, today)]);
      setStats(s);
      setTodayStatus(range.items[0]?.status ?? null);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
  }, [token, today]);

  useEffect(() => {
    load();
  }, [load]); 

  const toggle = async (status: Status) => {
    if (!token || busy) return;
    setBusy(true);
    try {
      if (todayStatus === status) await unmarkDay(token, today);
      else await markDay(token, today, status);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  return { stats, todayStatus, error, busy, toggle };
}