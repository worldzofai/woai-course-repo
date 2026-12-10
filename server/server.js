import express from "express";
import { healthRouter } from "./routes/health.js";
import { notesRouter } from "./routes/notes.js";
import { tagsRouter } from "./routes/tags.js";
import { usersRouter } from "./routes/users.js";
import { log } from "./logger.js";

// Builds the Express app. index.js starts it; the tests use it directly.
export function createApp(db) {
  const app = express();
  app.locals.db = db;

  app.use(express.json());

  // The old mobile client called the API from another origin.
  app.use((req, res, next) => {
    res.set("Access-Control-Allow-Origin", "*");
    next();
  });

  app.use((req, res, next) => {
    const started = Date.now();
    res.on("finish", () => {
      log("info", `${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - started}ms`);
    });
    next();
  });

  app.use("/api/health", healthRouter);
  app.use("/api/notes", notesRouter);
  app.use("/api/users", usersRouter);
  app.use("/api", tagsRouter);

  app.use((req, res) => {
    res.status(404).json({ error: "not found" });
  });

  // Error handler: Express sends any error thrown in a route here.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    const status = err.status || 500;
    log("error", `${req.method} ${req.originalUrl} ${err.stack || err}`);
    res.status(status).json({ error: status === 500 ? "Something went wrong" : err.message });
  });

  return app;
}
