import mongoose from "mongoose";
import app from "./app";
import pino from "pino";
import seed from "./seed";

const logger = pino();
const port = process.env.PORT || 4000;
const mongoUri = process.env.MONGODB_URI || "mongodb://mongo:27017/bookit";

async function start() {
  await mongoose.connect(mongoUri);
  logger.info("Connected to MongoDB");
  await seed();
  app.listen(port, () => logger.info(`Backend running on port ${port}`));
}

start().catch(err => {
  logger.error(err);
  process.exit(1);
});

