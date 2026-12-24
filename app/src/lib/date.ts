const pad = (n: number) => String(n).padStart(2, "0");

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function todayString(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parseDate(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function isValidDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  return todayString(parseDate(s)) === s;
}

export function longDayLabel(date: string): string {
  const d = parseDate(date);
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTH_NAMES[d.getMonth()]}`;
}

export function monthCells(year: number, month: number): (string | null)[] {
  const lead = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const cells: (string | null)[] = Array(lead).fill(null);
  for (let d = 1; d <= days; d++)
    cells.push(todayString(new Date(year, month, d)));
  while (cells.length < 42) cells.push(null);
  return cells;
}


export function addDays(date: string, n: number): string {
  const d = parseDate(date);
  return todayString(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n));
}


export function startOfWeek(date: string): string {
  const back = (parseDate(date).getDay() + 6) % 7; // Monday = 0
  return addDays(date, -back);
}
