export function greeting(d: Date = new Date()): string {
  const hour = d.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
