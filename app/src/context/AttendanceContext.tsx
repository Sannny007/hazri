import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AppState } from "react-native";
import { getRange, markDay, Status, unmarkDay } from "../api/attendance";
import { calcStats, Stats } from "../lib/stats";
import { useAuth } from "./AuthContext";

type Data = {
  records: Record<string, Status>;
  pending: Record<string, Status | null>;
};
const EMPTY: Data = { records: {}, pending: {} };

type AttendanceValue = {
  records: Record<string, Status>;
  stats: Stats;
  pendingCount: number;
  setStatus: (date: string, status: Status | null) => void;
  ensureYear: (year: number) => Promise<void>;
};

const AttendanceContext = createContext<AttendanceValue | null>(null);

export function AttendanceProvider({ children }: { children: ReactNode }) {
  const { user, token } = useAuth();
  const storageKey = `hazri:${user?.id}`;

  const dataRef = useRef<Data>(EMPTY);
  const [data, setData] = useState<Data>(EMPTY);
  const [ready, setReady] = useState(false);
  const flushing = useRef(false);
  const loadedYears = useRef(new Set<number>());

  const commit = useCallback((update: (d: Data) => Data) => {
    dataRef.current = update(dataRef.current);
    setData(dataRef.current);
  }, []);

  const flush = useCallback(async () => {
    if (!token || flushing.current) return;
    flushing.current = true;
    try {
      let entry: [string, Status | null] | undefined = Object.entries(
        dataRef.current.pending,
      )[0];
      while (entry) {
        const [date, status] = entry;
        if (status === null) await unmarkDay(token, date);
        else await markDay(token, date, status);

        commit((d) => {
          if (d.pending[date] !== status) return d;
          const pending = { ...d.pending };
          delete pending[date];
          return { ...d, pending };
        });
        entry = Object.entries(dataRef.current.pending)[0];
      }
    } catch {
    } finally {
      flushing.current = false;
    }
  }, [token, commit]);

  const loadYear = useCallback(
    async (year: number) => {
      if (!token || loadedYears.current.has(year)) return;
      try {
        const { items } = await getRange(
          token,
          `${year}-01-01`,
          `${year}-12-31`,
        );
        loadedYears.current.add(year);
        commit((d) => {
          const prefix = `${year}-`;
          const records: Record<string, Status> = {};
          for (const [date, s] of Object.entries(d.records)) {
            if (!date.startsWith(prefix)) records[date] = s;
          }
          for (const item of items) records[item.date] = item.status;
          for (const [date, s] of Object.entries(d.pending)) {
            if (!date.startsWith(prefix)) continue;
            if (s === null) delete records[date];
            else records[date] = s;
          }
          return { ...d, records };
        });
      } catch {
        // offline: keep showing what is saved on the phone
      }
    },
    [token, commit],
  );

  const setStatus = useCallback(
    (date: string, status: Status | null) => {
      commit((d) => {
        const records = { ...d.records };
        if (status === null) delete records[date];
        else records[date] = status;
        return { records, pending: { ...d.pending, [date]: status } };
      });
      flush();
    },
    [commit, flush],
  );

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        if (raw) commit(() => JSON.parse(raw) as Data);
      } catch {
        // unreadable saved data: start empty, the server will refill it
      }
      setReady(true);
      await flush();
      await loadYear(new Date().getFullYear());
    })();
  }, [storageKey, commit, flush, loadYear]);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(storageKey, JSON.stringify(data)).catch(() => {});
  }, [data, ready, storageKey]);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") flush();
    });
    return () => sub.remove();
  }, [flush]);

  const stats = useMemo(() => calcStats(data.records), [data.records]);
  const value = useMemo<AttendanceValue>(
    () => ({
      records: data.records,
      stats,
      pendingCount: Object.keys(data.pending).length,
      setStatus,
      ensureYear: loadYear,
    }),
    [data, stats, setStatus, loadYear],
  );

  return (
    <AttendanceContext.Provider value={value}>
      {children}
    </AttendanceContext.Provider>
  );
}

export function useAttendance(): AttendanceValue {
  const ctx = useContext(AttendanceContext);
  if (!ctx)
    throw new Error("useAttendance must be used inside <AttendanceProvider>");
  return ctx;
}
