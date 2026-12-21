import { Status } from "../api/attendance";
import { parseDate, todayString } from "./date";

export function isAutoHoliday(
  date: string,
  start: string,
  today: string,
): boolean {
  return date >= start && date <= today && parseDate(date).getDay() === 0;
}

export function countAutoHolidays(
  records: Record<string, Status>,
  start: string,
  today: string,
): number {
  const d = parseDate(start);
  d.setDate(d.getDate() + ((7 - d.getDay()) % 7));
  const end = parseDate(today);

  let count = 0;
  for (; d <= end; d.setDate(d.getDate() + 7)) {
    if (!records[todayString(d)]) count += 1;
  }
  return count;
}
