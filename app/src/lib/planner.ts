import { addDays, parseDate } from "./date";

const round1 = (n: number) => Math.round(n * 10) / 10;


export function safeBunks(
  attended: number,
  classDays: number,
  target: number,
): number {
  const t = target / 100;
  return Math.max(0, Math.floor(attended / t - classDays + 1e-9));
}


export function daysToRecover(
  attended: number,
  classDays: number,
  target: number,
): number {
  const t = target / 100;
  if (classDays === 0 || attended / classDays >= t) return 0;
  if (t >= 1) return Infinity; 
  return Math.ceil((t * classDays - attended) / (1 - t) - 1e-9);
}

export function whatIf(
  attended: number,
  classDays: number,
  mode: "skip" | "attend",
  days: number,
): number | null {
  const total = classDays + days;
  if (total === 0) return null;
  return round1(((attended + (mode === "attend" ? days : 0)) / total) * 100);
}


export function remainingClassDays(today: string, end: string): number {
  let count = 0;
  for (let date = addDays(today, 1); date <= end; date = addDays(date, 1)) {
    if (parseDate(date).getDay() !== 0) count += 1;
  }
  return count;
}

export type Projection = {
  maxPercent: number;
  canSkip: number | null; 
};

export function projectToEnd(
  attended: number,
  classDays: number,
  target: number,
  remaining: number,
): Projection {
  const total = classDays + remaining;
  const maxPercent =
    total === 0 ? 0 : round1(((attended + remaining) / total) * 100);
  const mustAttend = Math.max(
    0,
    Math.ceil((target / 100) * total - attended - 1e-9),
  );
  return {
    maxPercent,
    canSkip: mustAttend > remaining ? null : remaining - mustAttend,
  };
}
