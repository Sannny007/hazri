import { env } from "../config.js";

export type CodePurpose = "verify" | "reset";

const COPY: Record<CodePurpose, { subject: string; line: string }> = {
  verify: {
    subject: "Your Hazri verification code",
    line: "Use this code to verify your email address:",
  },
  reset: {
    subject: "Your Hazri password reset code",
    line: "Use this code to reset your password:",
  },
};

export async function sendCodeEmail(
  to: string,
  code: string,
  purpose: CodePurpose,
): Promise<void> {
  if (!env.brevoKey || !env.emailFrom) {
    if (env.devLogCodes) {
      console.log(`[dev] ${purpose} code for ${to}: ${code}`);
      return;
    }
    throw new Error("Email is not configured");
  }

  const { subject, line } = COPY[purpose];
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    signal: AbortSignal.timeout(10_000),
    headers: {
      "api-key": env.brevoKey,
      "content-type": "application/json",
      accept: "application/json",
    },
    body: JSON.stringify({
      sender: { name: env.emailFromName, email: env.emailFrom },
      to: [{ email: to }],
      subject,
      htmlContent:
        `<div style="font-family:Arial,sans-serif;max-width:420px">` +
        `<h2>Hazri</h2><p>${line}</p>` +
        `<p style="font-size:32px;font-weight:bold;letter-spacing:8px">${code}</p>` +
        `<p>It expires in 10 minutes. If you did not ask for it, you can ignore this email.</p></div>`,
    }),
  });
  if (!res.ok) throw new Error(`Email provider error ${res.status}`);
}
