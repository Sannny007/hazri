import { z } from "zod";
import { STATUSES } from "../models/Attendance.js";

export const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must look like YYYY-MM-DD")
  .refine((s) => {
    const d = new Date(`${s}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
  }, "Not a real date");

export const markSchema = z.object({ status: z.enum(STATUSES) });

export const rangeSchema = z.object({
  from: dateSchema.optional(),
  to: dateSchema.optional(),
});
