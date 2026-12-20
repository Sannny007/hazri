import { Schema, model } from "mongoose";

export const STATUSES = [
  "present",
  "absent",
  "halfday",
  "holiday",
  "leave",
] as const;
export type Status = (typeof STATUSES)[number];

const attendanceSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: STATUSES,
      required: true,
    },
  },
  { timestamps: true },
);

attendanceSchema.index({ user: 1, date: 1 }, { unique: true });
export const Attendance = model("Attendance", attendanceSchema);
