
function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env var: ${name}`);
  return value;
}


const optional = (name: string): string | undefined => process.env[name] || undefined;

export const env = {
  port: Number(process.env.PORT) || 4000,
  mongoUri: required("MONGO_URI"),
  jwtSecret: required("JWT_SECRET"),
  brevoKey: optional("BREVO_API_KEY"),
  emailFrom: optional("EMAIL_FROM"), 
  emailFromName: process.env.EMAIL_FROM_NAME || "Hazri",
  googleClientId: optional("GOOGLE_WEB_CLIENT_ID"),
  devLogCodes: process.env.DEV_LOG_CODES === "true", 
};

