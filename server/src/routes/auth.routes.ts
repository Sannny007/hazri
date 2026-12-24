import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config.js";
import { requireAuth } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { loginSchema, registerSchema } from "../schemas/auth.schema.js";
import { Attendance } from "../models/Attendance.js";

const router = Router();

const signToken = (userId: string) =>
  jwt.sign({ sub: userId }, env.jwtSecret, { expiresIn: "30d" });

const publicUser = (u: { id: string; name: string; email: string }) => ({
  id: u.id,
  name: u.name,
  email: u.email,
});

router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return res
      .status(400)
      .json({ error: `${issue.path.join(".")}: ${issue.message}` });
  }
  const { name, email, password } = parsed.data;

  if (await User.exists({ email })) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash });
  res.status(201).json({ token: signToken(user.id), user: publicUser(user) });
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Email and password are required" });
  }
  const { email, password } = parsed.data;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  res.json({ token: signToken(user.id), user: publicUser(user) });
});

router.get("/me", requireAuth, async (_req, res) => {
  const user = await User.findById(res.locals.userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ user: publicUser(user) });
});

router.delete("/me", requireAuth, async (_req, res) => {
  await Attendance.deleteMany({ user: res.locals.userId });
  await User.deleteOne({ _id: res.locals.userId });
  res.status(204).end();
});

export default router;
