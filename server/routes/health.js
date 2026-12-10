import fs from "node:fs";
import path from "node:path";
import { Router } from "express";
import { ROOT_DIR } from "../db.js";

export const healthRouter = Router();

// The app version is the one in the root package.json. Read it once at startup so the
// health check stays cheap; it only changes with a new release (and a restart).
const { version } = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, "package.json"), "utf8"));

// GET /api/health -> { status: "ok", version }
healthRouter.get("/", (req, res) => {
  res.json({ status: "ok", version });
});
