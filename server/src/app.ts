import express, { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import attendanceRoutes from "./routes/attendance.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express.json());
app.use(express.json({ limit: "200kb" }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many attempts. Try again in a few minutes." },
});
for (const path of [
  "/auth/login",
  "/auth/register",
  "/auth/verify-email",
  "/auth/resend-code",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/google",
]) {
  app.use(path, authLimiter);
}

app.get("/health", (_req, res) => {
  res.json({ status: "ok", app: "hazri" });
});

app.use("/auth", authRoutes);
app.use("/attendance", attendanceRoutes);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const status = (err as { status?: number }).status;
  if (status === 400) return res.status(400).json({ error: "Bad request" });
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

export default app;
