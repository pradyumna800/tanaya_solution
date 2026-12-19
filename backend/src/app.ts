import express, { type Express } from "express";
import { createApiRouter } from "./routes";
import { errorHandler, notFound } from "./middleware/errors";

export function createApp(): Express {
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "100kb" }));
  app.get("/health", (_req, res) => res.json({ status: "ok" }));
  app.use("/api/v1", createApiRouter());
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
