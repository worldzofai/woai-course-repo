// npm run setup -- --course <name>
// Writes .env with the port and database path your course's lessons use, then creates
// the database with the sample notes. Safe to run again: it never overwrites an existing .env.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { COURSES, courseFromArgs, fail } from "./courses.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 13)) {
  fail(`Node ${process.versions.node} is too old. Install Node 24 LTS (or 22.13+) and try again.`);
}

const courseId = courseFromArgs(process.argv);
const course = courseId ? COURSES[courseId] : COURSES.codex;
const envFile = path.join(root, ".env");

if (fs.existsSync(envFile)) {
  console.log(".env already exists, leaving it alone.");
  if (courseId) {
    console.log(`For ${course.name}, it should contain:`);
    console.log(`  PORT=${course.port}\n  DATABASE_PATH=${course.databasePath}`);
  }
} else {
  const example = fs.readFileSync(path.join(root, ".env.example"), "utf8");
  const env = example
    .replace(/^PORT=.*$/m, `PORT=${course.port}`)
    .replace(/^DATABASE_PATH=.*$/m, `DATABASE_PATH=${course.databasePath}`);
  fs.writeFileSync(envFile, env);
  console.log(`Wrote .env${courseId ? ` for ${course.name}` : ""}.`);
}

// Load .env the same way the server does, then create the database if it's missing.
await import("../server/env.js");
const { ROOT_DIR, databasePath, resetDatabase } = await import("../server/db.js");
const file = databasePath();
const where = path.relative(ROOT_DIR, file).replaceAll("\\", "/");
if (fs.existsSync(file)) {
  console.log(`${where} already exists. Run \`npm run db:reset\` to start over.`);
} else {
  const count = resetDatabase(file);
  console.log(`Created ${where} with ${count} sample notes.`);
}

console.log(
  `\nNext: npm run dev, then open http://localhost:5173 (API on port ${process.env.PORT || 3000}).`,
);
