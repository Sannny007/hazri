import bcrypt from "bcryptjs";
import { Response, Router } from "express";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import { ZodError } from "zod";
import { env } from "../config.js";
import { requireAuth } from "../middleware/auth.js";
import { Attendance } from "../models/Attendance.js";
import { User } from "../models/User.js";
import {
  avatarSchema,
  codeSchema,
  emailSchema,
  googleSchema,
  loginSchema,
  registerSchema,
  resetSchema,
} from "../schemas/auth.schema.js";
import { checkCode, CodeError, issueCode } from "../services/codes.js";
import { CodePurpose, sendCodeEmail } from "../services/mailer.js";

const router = Router();
const googleClient = new OAuth2Client();


const signToken = (userId: string) => jwt.sign({ sub: userId }, env.jwtSecret, { expiresIn: "30d" });

const publicUser = (u: { id: string; name: string; email: string; avatar?: string | null }) => ({
  id: u.id,
  name: u.name,
  email: u.email,
  avatar: u.avatar ?? null,
});

const firstIssue = (error: ZodError) => {
  const issue = error.issues[0];
  return `${issue.path.join(".")}: ${issue.message}`;
};


async function sendCode(email: string, purpose: CodePurpose) {
  const code = await issueCode(email, purpose);
  await sendCodeEmail(email, code, purpose);
}

function fail(res: Response, e: unknown) {
  if (e instanceof CodeError) return res.status(e.status).json({ error: e.message });
  console.error(e);
  return res.status(502).json({ error: "Could not send the email. Please try again later." });
}


router.post("/register", async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: firstIssue(parsed.error) });
  const { name, email, password } = parsed.data;

  let user = await User.findOne({ email });
  if (user && user.emailVerified !== false) {
    return res.status(409).json({
      error: user.passwordHash ? "Email already registered" : "This email uses Google sign-in. Tap Continue with Google.",
    });
  }

  const passwordHash = await bcrypt.hash(password, 12); 
  if (user) {
    user.name = name;
    user.passwordHash = passwordHash;
    await user.save();
  } else {
    user = await User.create({ name, email, passwordHash, emailVerified: false });
  }

  try {
    await sendCode(email, "verify");
  } catch (e) {
    return fail(res, e);
  }
  res.status(201).json({ needsVerification: true, email });
});


router.post("/verify-email", async (req, res) => {
  const parsed = codeSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: firstIssue(parsed.error) });
  const { email, code } = parsed.data;

  const user = await User.findOne({ email });
  if (!user || !(await checkCode(email, "verify", code))) {
    return res.status(400).json({ error: "That code is wrong or has expired." });
  }
  user.emailVerified = true;
  await user.save();
  res.json({ token: signToken(user.id), user: publicUser(user) });
});


router.post("/resend-code", async (req, res) => {
  const parsed = emailSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: firstIssue(parsed.error) });

  const user = await User.findOne({ email: parsed.data.email });
  if (user && user.emailVerified === false) {
    try {
      await sendCode(parsed.data.email, "verify");
    } catch (e) {
      return fail(res, e);
    }
  }
  res.json({ ok: true });
});

router.post("/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Email and password are required" });
  const { email, password } = parsed.data;

  const user = await User.findOne({ email });
  if (!user || !user.passwordHash || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ error: "Invalid email or password. If you signed up with Google, use Continue with Google." });
  }

  if (user.emailVerified === false) {
    try {
      await sendCode(email, "verify");
    } catch {
      // cooldown or mail problem: the verify screen has a Resend button
    }
    return res.status(403).json({ error: "Please verify your email first.", needsVerification: true, email });
  }
  res.json({ token: signToken(user.id), user: publicUser(user) });
});


router.post("/forgot-password", async (req, res) => {
  const parsed = emailSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: firstIssue(parsed.error) });

  const user = await User.findOne({ email: parsed.data.email });
  if (user && user.passwordHash && user.emailVerified !== false) {
    try {
      await sendCode(parsed.data.email, "reset");
    } catch (e) {
      return fail(res, e);
    }
  }
  res.json({ ok: true });
});

router.post("/reset-password", async (req, res) => {
  const parsed = resetSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: firstIssue(parsed.error) });
  const { email, code, password } = parsed.data;

  const user = await User.findOne({ email });
  if (!user || !(await checkCode(email, "reset", code))) {
    return res.status(400).json({ error: "That code is wrong or has expired." });
  }
  user.passwordHash = await bcrypt.hash(password, 12);
  user.emailVerified = true;
  await user.save();
  res.json({ token: signToken(user.id), user: publicUser(user) });
});


router.post("/google", async (req, res) => {
  const parsed = googleSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Google sign-in failed" });
  if (!env.googleClientId) return res.status(503).json({ error: "Google sign-in is not set up on the server yet" });

  let payload;
  try {
    const ticket = await googleClient.verifyIdToken({ idToken: parsed.data.idToken, audience: env.googleClientId });
    payload = ticket.getPayload();
  } catch {
    return res.status(401).json({ error: "Google sign-in failed. Please try again." });
  }
  if (!payload?.sub || !payload.email || !payload.email_verified) {
    return res.status(401).json({ error: "Your Google email is not verified." });
  }

  const email = payload.email.toLowerCase();
  let user = await User.findOne({ $or: [{ googleId: payload.sub }, { email }] });
  if (!user) {
    user = await User.create({
      name: payload.name ?? email.split("@")[0],
      email,
      googleId: payload.sub,
      emailVerified: true,
      avatar: payload.picture,
    });
  } else {
    if (!user.googleId) user.googleId = payload.sub;
    user.emailVerified = true; 
    if (!user.avatar && payload.picture) user.avatar = payload.picture;
    await user.save();
  }
  res.json({ token: signToken(user.id), user: publicUser(user) });
});


router.get("/me", requireAuth, async (_req, res) => {
  const user = await User.findById(res.locals.userId);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ user: publicUser(user) });
});

router.put("/avatar", requireAuth, async (req, res) => {
  const parsed = avatarSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "That picture is not valid or is too big" });
  await User.updateOne({ _id: res.locals.userId }, { avatar: parsed.data.image });
  res.json({ ok: true });
});

router.delete("/avatar", requireAuth, async (_req, res) => {
  await User.updateOne({ _id: res.locals.userId }, { $unset: { avatar: "" } });
  res.status(204).end();
});


router.delete("/me", requireAuth, async (_req, res) => {
  await Attendance.deleteMany({ user: res.locals.userId });
  await User.deleteOne({ _id: res.locals.userId });
  res.status(204).end();
});

export default router;