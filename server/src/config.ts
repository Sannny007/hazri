function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env var: ${name}`);
  return value.trim();
}
const uri = process.env.MONGO_URI;

console.log("Mongo URI check:", {
  exists: !!uri,
  validScheme:
    uri?.startsWith("mongodb://") || uri?.startsWith("mongodb+srv://"),
  length: uri?.length,
  hasWhitespace: uri !== uri?.trim(),
});

const mongoUri = required("MONGO_URI");

if (!/^mongodb(\+srv)?:\/\//.test(mongoUri)) {
  throw new Error("Invalid MONGO_URI format");
}

export const env = {
  port: Number(process.env.PORT) || 4000,
  mongoUri,
  jwtSecret: required("JWT_SECRET"),
};
