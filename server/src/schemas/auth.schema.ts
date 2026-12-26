import { z } from "zod";

const email = z.string().trim().toLowerCase().email();
const password = z.string().min(8).max(72);
const code = z
  .string()
  .trim()
  .regex(/^\d{6}$/, "Enter the 6 digit code");

export const registerSchema = z.object({
  name: z.string().trim().min(2).max(50),
  email,
  password,
});
export const loginSchema = z.object({ email, password: z.string().min(1) });
export const emailSchema = z.object({ email });
export const codeSchema = z.object({ email, code });
export const resetSchema = z.object({ email, code, password });
export const googleSchema = z.object({ idToken: z.string().min(20) });

export const avatarSchema = z.object({
  image: z
    .string()
    .max(150_000)
    .regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/),
});
