import { Status } from "../api/attendance";
import { countAutoHolidays } from "./autoHoliday";
import { Semester } from "./semester";

export type Stats = {
  present: number;
  absent: number;
  halfday: number;
  holiday: number;
  leave: number;
  classDays: number;
  marked: number;
  percent: number | null;
};

export function calcStats(
  records: Record<string, Status>,
  semester: Semester,
  today: string,
): Stats {
  const { start, end } = semester;
  const last = end !== null && end < today ? end : today;

  const c: Record<Status, number> = {
    present: 0,
    absent: 0,
    halfday: 0,
    holiday: 0,
    leave: 0,
  };
  for (const [date, status] of Object.entries(records)) {
    if (date >= start && date <= last) c[status] += 1;
  }
  c.holiday += countAutoHolidays(records, start, last);

  const classDays = c.present + c.absent + c.halfday;
  const attended = c.present + c.halfday * 0.5;
  const percent =
    classDays === 0 ? null : Math.round((attended / classDays) * 1000) / 10;
  return { ...c, classDays, marked: classDays + c.holiday + c.leave, percent };
}
