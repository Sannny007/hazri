import mongoose from "mongoose";
import app from "./app";
import { env } from "./config";

async function main() {
  await mongoose.connect(env.mongoUri);
  console.log("MongoDB connected");
  app.listen(env.port, "0.0.0.0", () => {
    console.log(`Hazri server running on port ${env.port}`);
  });
}

main().catch((err) => {
  console.error("Failed to start:", err);
  process.exit(1);
});
