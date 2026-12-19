export type Counts = { present: number; absent: number; holiday: number };

export function calcStats(counts: Counts) {
  const counted = counts.present + counts.absent;
  const percent = 
    counted === 0 ? null : Math.round((counts.present / counted) * 1000) / 10;
  return { ...counts, percent };
}