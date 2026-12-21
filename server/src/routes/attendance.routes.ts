import { Router } from "express";
import { calcStats } from "../lib/stats.js";
import { requireAuth } from "../middleware/auth.js";
import { Attendance, Status, STATUSES } from "../models/Attendance.js";
import {
  dateSchema,
  markSchema,
  rangeSchema,
} from "../schemas/attendance.schema.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res) => {
  const parsed = rangeSchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.issues[0].message });
  }
  const { from, to } = parsed.data;

  const filter: Record<string, unknown> = { user: res.locals.userId };
  if (from || to) {
    filter.date = { ...(from && { $gte: from }), ...(to && { $lte: to }) };
  }

  const items = await Attendance.find(filter)
    .sort({ date: 1 })
    .select("date status -_id")
    .lean();
  res.json({ items });
});

router.get("/stats", async (_req, res) => {
  const count = (status: Status) =>
    Attendance.countDocuments({ user: res.locals.userId, status });
  const [present, absent, halfday, holiday, leave] = await Promise.all([
    count("present"),
    count("absent"),
    count("halfday"),
    count("holiday"),
    count("leave"),
  ]);
  res.json(calcStats({ present, absent, halfday, holiday, leave }));
});

router.put("/:date", async (req, res) => {
  const date = dateSchema.safeParse(req.params.date);
  if (!date.success)
    return res
      .status(400)
      .json({ error: `date: ${date.error.issues[0].message}` });

  const body = markSchema.safeParse(req.body);
  if (!body.success)
    return res
      .status(400)
      .json({ error: `status must be one of: ${STATUSES.join(", ")}` });

  const record = await Attendance.findOneAndUpdate(
    { user: res.locals.userId, date: date.data },
    { status: body.data.status },
    { upsert: true, returnDocument: "after" },
  );
  if (!record)
    return res.status(500).json({ error: "Could not save attendance" });
  res.json({ date: record.date, status: record.status });
});

router.delete("/:date", async (req, res) => {
  const date = dateSchema.safeParse(req.params.date);
  if (!date.success)
    return res
      .status(400)
      .json({ error: `date: ${date.error.issues[0].message}` });

  await Attendance.deleteOne({ user: res.locals.userId, date: date.data });
  res.status(204).end();
});

export default router;
