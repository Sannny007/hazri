import { Status } from "../api/attendance";
import { addDays, parseDate } from "./date";

export function streaks(
  records: Record<string, Status>,
  start: string,
  today: string,
): { current: number; best: number } {
  let run = 0;
  let best = 0;
  for (let date = start; date <= today; date = addDays(date, 1)) {
    const status = records[date];
    if (status === "holiday" || status === "leave") continue;
    if (!status) {
      if (parseDate(date).getDay() === 0) continue;
      if (date === today) continue;
      run = 0;
      continue;
    }
    if (status === "absent") {
      run = 0;
      continue;
    }
    run += 1;
    best = Math.max(best, run);
  }
  return { current: run, best };
}
