export type Counts = {
  present: number;
  absent: number;
  halfday: number;
  holiday: number;
  leave: number;
};

export function calcStats(counts: Counts) {
  const classDays = counts.present + counts.absent + counts.halfday;
  const attended = counts.present + counts.halfday * 0.5;
  const percent =
    classDays === 0 ? null : Math.round((attended / classDays) * 1000) / 10;
  return {
    ...counts,
    classDays,
    marked: classDays + counts.holiday + counts.leave,
    percent,
  };
}
