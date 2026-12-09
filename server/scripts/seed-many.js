// npm run db:seed-many -- --count 10000 [--db path/to/file.db]
// Copies your database to a separate file (default: next to it, as *.perf.db) and fills the
// copy with generated notes, for performance work. Your real database is never touched.
import "../env.js";
import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR, databasePath, migrate, openDatabase, seed } from "../db.js";

function arg(name, fallback) {
  const i = process.argv.indexOf(name);
  return i === -1 ? fallback : process.argv[i + 1];
}

const count = Number(arg("--count", 10000));
if (!Number.isInteger(count) || count < 1) {
  console.error("--count must be a positive whole number");
  process.exit(1);
}

const source = databasePath();
const target = path.resolve(ROOT_DIR, arg("--db", source.replace(/\.db$/, "") + ".perf.db"));
if (target === source) {
  console.error("Refusing to write generated notes into your main database. Pick another --db.");
  process.exit(1);
}

for (const suffix of ["", "-wal", "-shm"]) fs.rmSync(target + suffix, { force: true });
if (fs.existsSync(source)) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
}

const db = openDatabase(target);
migrate(db);
if (!fs.existsSync(source)) seed(db);

const words = [
  "plan",
  "idea",
  "meeting",
  "draft",
  "list",
  "review",
  "bug",
  "trip",
  "recipe",
  "book",
];
const tags = ["work", "personal", "home", "admin", "docs", "planning", "shopping", "travel", ""];
const pick = (list, i) => list[(i * 7919) % list.length];
const insert = db.prepare(
  "INSERT INTO notes (title, body, tags, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
);

const started = Date.now();
const start = Date.UTC(2020, 0, 1);
db.exec("BEGIN");
for (let i = 1; i <= count; i++) {
  const created = new Date(start + i * 3_600_000).toISOString();
  const tagList = [pick(tags, i), pick(tags, i + 3)].filter(Boolean);
  insert.run(
    `${pick(words, i)} ${pick(words, i + 1)} #${i}`,
    `Generated note ${i}. ${pick(words, i + 2)} ${pick(words, i + 5)}.`,
    [...new Set(tagList)].join(","),
    created,
    created,
  );
}
db.exec("COMMIT");
const total = db.prepare("SELECT COUNT(*) AS n FROM notes").get().n;
db.close();

console.log(
  `Added ${count} notes to ${path.relative(ROOT_DIR, target).replaceAll("\\", "/")} in ${Date.now() - started} ms (${total} notes in total).`,
);
console.log(
  `Point the API at it with: DATABASE_PATH=${path.relative(ROOT_DIR, target).replaceAll("\\", "/")} npm run dev`,
);
