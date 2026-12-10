import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR } from "./db.js";

function logFile() {
  if (process.env.NODE_ENV === "test") return null;
  const file = process.env.LOG_FILE ?? "logs/server.log";
  return file ? path.resolve(ROOT_DIR, file) : null;
}

export function log(level, message) {
  const line = `${new Date().toISOString()} ${level.toUpperCase()} ${message}`;
  if (level === "error") console.error(line);
  else if (process.env.NODE_ENV !== "test") console.log(line);

  const file = logFile();
  if (file) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, line + "\n");
  }
}
