import crypto from "crypto";
import { env } from "../config.js";
import { EmailCode } from "../models/EmailCode.js";
import type { CodePurpose } from "./mailer.js";

const CODE_MINUTES = 10;
const MAX_ATTEMPTS = 5; 
const COOLDOWN_SECONDS = 60;
const MAX_SENDS_PER_HOUR = 5;

export class CodeError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}


const hash = (email: string, purpose: CodePurpose, code: string) =>
  crypto.createHmac("sha256", env.jwtSecret).update(`${email}|${purpose}|${code}`).digest("hex");


export async function issueCode(email: string, purpose: CodePurpose): Promise<string> {
  const now = new Date();
  const existing = await EmailCode.findOne({ email, purpose });

  if (existing && now.getTime() - existing.lastSentAt.getTime() < COOLDOWN_SECONDS * 1000) {
    throw new CodeError("Please wait a minute before asking for another code.", 429);
  }

  let sends = 1;
  let windowStart = now;
  if (existing && now.getTime() - existing.windowStart.getTime() < 60 * 60 * 1000) {
    sends = existing.sends + 1;
    windowStart = existing.windowStart;
  }
  if (sends > MAX_SENDS_PER_HOUR) throw new CodeError("Too many codes asked for. Try again in an hour.", 429);

  const code = String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");
  await EmailCode.findOneAndUpdate(
    { email, purpose },
    {
      codeHash: hash(email, purpose, code),
      expiresAt: new Date(now.getTime() + CODE_MINUTES * 60 * 1000),
      attempts: 0,
      lastSentAt: now,
      windowStart,
      sends,
    },
    { upsert: true }
  );
  return code;
}


export async function checkCode(email: string, purpose: CodePurpose, code: string): Promise<boolean> {
  const doc = await EmailCode.findOne({ email, purpose });
  if (!doc || doc.expiresAt < new Date() || doc.attempts >= MAX_ATTEMPTS) return false;

  const given = Buffer.from(hash(email, purpose, code));
  const real = Buffer.from(doc.codeHash);
  const ok = given.length === real.length && crypto.timingSafeEqual(given, real);
  if (!ok) {
    doc.attempts += 1;
    await doc.save();
    return false;
  }
  await doc.deleteOne();
  return true;
}