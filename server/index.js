import "./env.js";
import fs from "node:fs";
import path from "node:path";
import { createApp } from "./server.js";
import { ROOT_DIR, databasePath, openDatabase, migrate, seed } from "./db.js";
import { log } from "./logger.js";

const port = Number(process.env.PORT) || 3000;
const file = databasePath();
const firstRun = file === ":memory:" || !fs.existsSync(file);

const db = openDatabase(file);
const ran = migrate(db);
if (ran.length > 0) log("info", `Applied migrations: ${ran.join(", ")}`);

if (firstRun) {
  const count = seed(db);
  log("info", `Created ${path.relative(ROOT_DIR, file) || file} with ${count} sample notes`);
}

createApp(db).listen(port, () => {
  log("info", `API listening on http://localhost:${port}`);
});
