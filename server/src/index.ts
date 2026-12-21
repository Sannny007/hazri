import mongoose from "mongoose";
import app from "./app.js";
import { env } from "./config.js";

async function main() {
  await mongoose.connect(env.mongoUri);
  console.log("MongoDB connected");
  app.get("/", (_req, res) => {
    res.status(200).json({
      message: "Hazri API is running",
    });
  });
  app.listen(env.port, "0.0.0.0", () => {
    console.log(`Hazri server running on port ${env.port}`);
  });
}

main().catch((err) => {
  console.error("Failed to start:", err);
  process.exit(1);
});
