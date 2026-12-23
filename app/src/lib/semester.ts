export type Semester = { start: string; end: string | null };

export type SemesterSummary = {
  start: string;
  end: string;
  percent: number | null;
  classDays: number;
  present: number;
  absent: number;
  halfday: number;
  holiday: number;
  leave: number;
  deleteOn: string | null;
  deleted: boolean;
};