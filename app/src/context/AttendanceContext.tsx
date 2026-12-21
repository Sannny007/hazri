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
import { todayString } from "../lib/date";
import { calcStats, Stats } from "../lib/stats";
import { useAuth } from "./AuthContext";

type Data = {
  records: Record<string, Status>;
  pending: Record<string, Status | null>;
  semesterStart: string | null;
};
const EMPTY: Data = { records: {}, pending: {}, semesterStart: null };

type AttendanceValue = {
  records: Record<string, Status>;
  stats: Stats;
  today: string;
  semesterStart: string;
  pendingCount: number;
  setStatus: (date: string, status: Status | null) => void;
  setSemesterStart: (date: string) => void;
  ensureYear: (year: number) => Promise<void>;
};

const AttendanceContext = createContext<AttendanceValue | null>(null);

export function AttendanceProvider({ children }: { children: ReactNode }) {
  const { user, token } = useAuth();
  const storageKey = `hazri:${user?.id}`;

  const dataRef = useRef<Data>(EMPTY);
  const [data, setData] = useState<Data>(EMPTY);
  const [ready, setReady] = useState(false);
  const [, setTick] = useState(0);
  const flushing = useRef(false);
  const loadedYears = useRef(new Set<number>());

  const today = todayString();
  const semesterStart = data.semesterStart ?? `${today.slice(0, 4)}-01-01`;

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
      // offline or server down: nothing is lost, it is retried on the next change or app open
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
        return { ...d, records, pending: { ...d.pending, [date]: status } };
      });
      flush();
    },
    [commit, flush],
  );

  const setSemesterStart = useCallback(
    (date: string) => commit((d) => ({ ...d, semesterStart: date })),
    [commit],
  );

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        if (raw)
          commit(() => ({ ...EMPTY, ...(JSON.parse(raw) as Partial<Data>) }));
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
      if (state === "active") {
        setTick((t) => t + 1);
        flush();
      }
    });
    return () => sub.remove();
  }, [flush]);

  const stats = useMemo(
    () => calcStats(data.records, semesterStart, today),
    [data.records, semesterStart, today],
  );
  const value = useMemo<AttendanceValue>(
    () => ({
      records: data.records,
      stats,
      today,
      semesterStart,
      pendingCount: Object.keys(data.pending).length,
      setStatus,
      setSemesterStart,
      ensureYear: loadYear,
    }),
    [data, stats, today, semesterStart, setStatus, setSemesterStart, loadYear],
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
