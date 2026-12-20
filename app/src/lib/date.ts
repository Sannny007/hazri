const pad = (n: number) => String(n).padStart(2, "0");
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Date on the PHONE as "YYYY-MM-DD".
// We do NOT use toISOString(): it gives the UTC date, which is the wrong day late at night in India.
export function todayString(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

// "2026-12-19" -> a Date at local midnight
export function parseDate(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// The last n days as strings, NEWEST FIRST: [today, yesterday, ...]
export function lastNDays(n: number, from: Date = new Date()): string[] {
  return Array.from({ length: n }, (_, i) =>
    todayString(new Date(from.getFullYear(), from.getMonth(), from.getDate() - i))
  );
}

// Text for a list row: "Today" / "Yesterday" / "Friday", plus "18 Dec"
export function dayLabel(date: string, today: string): { title: string; subtitle: string } {
  const d = parseDate(date);
  const t = parseDate(today);
  const yesterday = todayString(new Date(t.getFullYear(), t.getMonth(), t.getDate() - 1));
  const title = date === today ? "Today" : date === yesterday ? "Yesterday" : WEEKDAYS[d.getDay()];
  return { title, subtitle: `${d.getDate()} ${MONTHS[d.getMonth()]}` };
}