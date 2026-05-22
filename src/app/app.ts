import express from "express";
import helmet from "helmet";
import cors from "cors";
import { env } from "../config/env.config";
import { callRouter } from "../routes/call.routes";
import { healthRouter } from "../routes/health.routes";
import { callRateLimiter } from "../middleware/rate-limiter.middleware";
import { errorHandler, notFoundHandler } from "../middleware/error.middleware";

export function createApp(): express.Application {
  const app = express();

  app.use(helmet());

  app.use(
    cors({
      origin: (origin, callback) => {
        if (origin == null || env.ALLOWED_ORIGINS.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(new Error(`CORS blocked for origin: ${origin}`));
      },
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );

  app.use(express.json({ limit: "16kb" }));
  app.use(express.urlencoded({ extended: false, limit: "16kb" }));

  app.use("/health", healthRouter);
  app.use("/api/calls", callRateLimiter, callRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
