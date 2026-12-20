import { Status } from "../api/attendance";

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

export function calcStats(records: Record<string, Status>): Stats {
  const c: Record<Status, number> = {
    present: 0,
    absent: 0,
    halfday: 0,
    holiday: 0,
    leave: 0,
  };
  for (const status of Object.values(records)) c[status] += 1;

  const classDays = c.present + c.absent + c.halfday;
  const attended = c.present + c.halfday * 0.5;
  const percent =
    classDays === 0 ? null : Math.round((attended / classDays) * 1000) / 10;
  return { ...c, classDays, marked: classDays + c.holiday + c.leave, percent };
}
