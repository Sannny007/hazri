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
import { getServerTime } from "../api/client";
import { AUTO_DELETE_AFTER_DAYS } from "../config";
import { addDays, todayString } from "../lib/date";
import { Semester, SemesterSummary } from "../lib/semester";
import { calcStats, Stats } from "../lib/stats";
import { useAuth } from "./AuthContext";

export type Reminder = { enabled: boolean; hour: number; minute: number };

type Data = {
  records: Record<string, Status>;
  pending: Record<string, Status | null>;
  semester: Semester | null;
  past: SemesterSummary[];
  target: number;
  reminder: Reminder;
};
const EMPTY: Data = {
  records: {},
  pending: {},
  semester: null,
  past: [],
  target: 75,
  reminder: { enabled: false, hour: 20, minute: 0 },
};

type AttendanceValue = {
  records: Record<string, Status>;
  stats: Stats;
  today: string;
  semester: Semester;
  semesterStart: string;
  semesterEnded: boolean;
  autoUntil: string;
  deleteOn: string | null;
  past: SemesterSummary[];
  target: number;
  reminder: Reminder;
  pendingCount: number;
  setStatus: (date: string, status: Status | null) => void;
  ensureYear: (year: number) => Promise<void>;
  setSemester: (start: string, end: string | null) => void;
  setTarget: (target: number) => void;
  setReminder: (reminder: Reminder) => void;
  startNewSemester: (start: string, end: string | null) => void;
  deleteSemesterNow: () => Promise<boolean>;
};

const AttendanceContext = createContext<AttendanceValue | null>(null);

function summarize(
  records: Record<string, Status>,
  sem: Semester,
  end: string,
  today: string,
  deleteOn: string | null,
): SemesterSummary {
  const s = calcStats(records, { start: sem.start, end }, today);
  return {
    start: sem.start,
    end,
    percent: s.percent,
    classDays: s.classDays,
    present: s.present,
    absent: s.absent,
    halfday: s.halfday,
    holiday: s.holiday,
    leave: s.leave,
    deleteOn,
    deleted: false,
  };
}

export function AttendanceProvider({ children }: { children: ReactNode }) {
  const { user, token } = useAuth();
  const storageKey = `hazri:${user?.id}`;

  const dataRef = useRef<Data>(EMPTY);
  const [data, setData] = useState<Data>(EMPTY);
  const [ready, setReady] = useState(false);
  const [, setTick] = useState(0);
  const flushing = useRef(false);
  const cleaning = useRef(false);
  const loadedYears = useRef(new Set<number>());

  const today = todayString();
  const semester = useMemo<Semester>(
    () => data.semester ?? { start: `${today.slice(0, 4)}-01-01`, end: null },
    [data.semester, today],
  );
  const semesterEnded = semester.end !== null && today > semester.end;
  const autoUntil =
    semester.end !== null && semester.end < today ? semester.end : today;
  const deleteOn =
    semester.end !== null && AUTO_DELETE_AFTER_DAYS !== null
      ? addDays(semester.end, AUTO_DELETE_AFTER_DAYS + 1)
      : null;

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

  const purgeRange = useCallback(
    async (start: string, end: string): Promise<boolean> => {
      if (!token) return false;
      try {
        const { items } = await getRange(token, start, end);
        commit((d) => {
          const records: Record<string, Status> = {};
          const pending = { ...d.pending };
          for (const [date, s] of Object.entries(d.records)) {
            if (date >= start && date <= end) pending[date] = null;
            else records[date] = s;
          }
          for (const item of items) pending[item.date] = null;
          return { ...d, records, pending };
        });
        flush();
        return true;
      } catch {
        return false;
      }
    },
    [token, commit, flush],
  );

  const deleteSemesterNow = useCallback(async (): Promise<boolean> => {
    const now = todayString();
    const d0 = dataRef.current;
    const sem = d0.semester;
    if (!sem || sem.end === null) return false;
    const summary = summarize(d0.records, sem, sem.end, now, null);
    if (!(await purgeRange(sem.start, sem.end))) return false;
    commit((d) => ({
      ...d,
      past: [...d.past, { ...summary, deleted: true }],
      semester: { start: now, end: null },
    }));
    return true;
  }, [purgeRange, commit]);

  const startNewSemester = useCallback(
    (start: string, end: string | null) => {
      const now = todayString();
      commit((d) => {
        const old = d.semester ?? {
          start: `${now.slice(0, 4)}-01-01`,
          end: null,
        };
        let oldEnd = old.end ?? addDays(start, -1);
        if (oldEnd < old.start) oldEnd = old.start;
        const when =
          AUTO_DELETE_AFTER_DAYS === null
            ? null
            : addDays(oldEnd, AUTO_DELETE_AFTER_DAYS + 1);
        return {
          ...d,
          past: [...d.past, summarize(d.records, old, oldEnd, now, when)],
          semester: { start, end },
        };
      });
    },
    [commit],
  );

  const runCleanup = useCallback(async () => {
    if (AUTO_DELETE_AFTER_DAYS === null || cleaning.current) return;
    cleaning.current = true;
    try {
      const now = todayString();
      const sem = dataRef.current.semester;
      const currentDue =
        sem !== null &&
        sem.end !== null &&
        now >= addDays(sem.end, AUTO_DELETE_AFTER_DAYS + 1);
      const pastDue = dataRef.current.past.some(
        (p) => !p.deleted && p.deleteOn !== null && now >= p.deleteOn,
      );
      if (!currentDue && !pastDue) return;

      const serverNow = await getServerTime();
      if (
        !serverNow ||
        Math.abs(serverNow.getTime() - Date.now()) > 2 * 24 * 60 * 60 * 1000
      )
        return;

      if (currentDue && sem && sem.end !== null) {
        const end = sem.end;
        commit((d) => ({
          ...d,
          past: [...d.past, summarize(d.records, sem, end, now, now)],
          semester: { start: now, end: null },
        }));
      }

      for (const p of dataRef.current.past) {
        if (p.deleted || p.deleteOn === null || now < p.deleteOn) continue;
        if (await purgeRange(p.start, p.end)) {
          commit((d) => ({
            ...d,
            past: d.past.map((x) =>
              x.start === p.start && x.end === p.end
                ? { ...x, deleted: true }
                : x,
            ),
          }));
        }
      }
    } finally {
      cleaning.current = false;
    }
  }, [commit, purgeRange]);

  const setSemester = useCallback(
    (start: string, end: string | null) =>
      commit((d) => ({ ...d, semester: { start, end } })),
    [commit],
  );
  const setTarget = useCallback(
    (target: number) => commit((d) => ({ ...d, target })),
    [commit],
  );
  const setReminder = useCallback(
    (reminder: Reminder) => commit((d) => ({ ...d, reminder })),
    [commit],
  );

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(storageKey);
        if (raw) {
          const saved = JSON.parse(raw) as Partial<Data> & {
            semesterStart?: string | null;
          };
          commit(() => ({
            ...EMPTY,
            ...saved,
            semester:
              saved.semester ??
              (saved.semesterStart
                ? { start: saved.semesterStart, end: null }
                : null),
          }));
        }
      } catch {
        // unreadable saved data: start empty, the server will refill it
      }
      setReady(true);
      await flush();
      await loadYear(new Date().getFullYear());
      await runCleanup();
    })();
  }, [storageKey, commit, flush, loadYear, runCleanup]);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(storageKey, JSON.stringify(data)).catch(() => {});
  }, [data, ready, storageKey]);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        setTick((t) => t + 1);
        flush().then(runCleanup);
      }
    });
    return () => sub.remove();
  }, [flush, runCleanup]);

  const stats = useMemo(
    () => calcStats(data.records, semester, today),
    [data.records, semester, today],
  );
  const value = useMemo<AttendanceValue>(
    () => ({
      records: data.records,
      stats,
      today,
      semester,
      semesterStart: semester.start,
      semesterEnded,
      autoUntil,
      deleteOn,
      past: data.past,
      target: data.target,
      reminder: data.reminder,
      pendingCount: Object.keys(data.pending).length,
      setStatus,
      ensureYear: loadYear,
      setSemester,
      setTarget,
      setReminder,
      startNewSemester,
      deleteSemesterNow,
    }),
    [
      data,
      stats,
      today,
      semester,
      semesterEnded,
      autoUntil,
      deleteOn,
      setStatus,
      loadYear,
      setSemester,
      setTarget,
      setReminder,
      startNewSemester,
      deleteSemesterNow,
    ],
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
