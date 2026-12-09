import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const here = path.dirname(fileURLToPath(import.meta.url));

export const ROOT_DIR = path.resolve(here, "..");
export const MIGRATIONS_DIR = path.join(here, "migrations");
export const SEED_FILE = path.join(here, "seed", "notes.json");
export const USERS_SEED_FILE = path.join(here, "seed", "users.json");

// The database file. Paths in DATABASE_PATH are relative to the repo root.
export function databasePath() {
  const file = process.env.DATABASE_PATH || "server/notes.db";
  if (file === ":memory:") return file;
  return path.resolve(ROOT_DIR, file);
}

export function openDatabase(file = databasePath()) {
  if (file !== ":memory:") {
    fs.mkdirSync(path.dirname(file), { recursive: true });
  }
  const db = new DatabaseSync(file);
  db.exec("PRAGMA foreign_keys = ON");
  return db;
}

// ---------------------------------------------------------------------------
// Migrations
// ---------------------------------------------------------------------------

export function migrate(db) {
  db.exec(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version TEXT PRIMARY KEY,
    applied_at TEXT NOT NULL
  )`);

  const applied = new Set(
    db
      .prepare("SELECT version FROM schema_migrations")
      .all()
      .map((row) => row.version),
  );

  const files = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((name) => name.endsWith(".sql"))
    .sort();

  const ran = [];
  for (const name of files) {
    if (applied.has(name)) continue;
    const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, name), "utf8");
    db.exec("BEGIN");
    try {
      db.exec(sql);
      db.prepare("INSERT INTO schema_migrations (version, applied_at) VALUES (?, ?)").run(
        name,
        new Date().toISOString(),
      );
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw new Error(`Migration ${name} failed: ${err.message}`, { cause: err });
    }
    ran.push(name);
  }
  return ran;
}

// ---------------------------------------------------------------------------
// Sample data
// ---------------------------------------------------------------------------

export function seed(db, notes = JSON.parse(fs.readFileSync(SEED_FILE, "utf8"))) {
  const insert = db.prepare(
    "INSERT INTO notes (title, body, tags, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
  );
  for (const note of notes) {
    // Older notes predate tags and updated_at, so both can be null here.
    const updatedAt = "updated_at" in note ? note.updated_at : note.created_at;
    insert.run(note.title, note.body, note.tags, note.created_at, updatedAt);
  }
  seedUsers(db);
  return notes.length;
}

// Sample users and a few shared notes, left over from the shared-notebooks work.
function seedUsers(db) {
  const { users, shares } = JSON.parse(fs.readFileSync(USERS_SEED_FILE, "utf8"));
  const insertUser = db.prepare("INSERT INTO users (name, email, created_at) VALUES (?, ?, ?)");
  for (const user of users) insertUser.run(user.name, user.email, user.created_at);

  const insertShare = db.prepare(`
    INSERT INTO note_shares (note_id, user_id, created_at)
    SELECT notes.id, users.id, ? FROM notes, users
    WHERE notes.title = ? AND users.email = ?`);
  for (const share of shares) {
    insertShare.run(new Date().toISOString(), share.note_title, share.user_email);
  }
}

export function countNotes(db) {
  return db.prepare("SELECT COUNT(*) AS n FROM notes").get().n;
}

// Deletes the database file and builds a fresh one with the sample notes.
export function resetDatabase(file = databasePath()) {
  for (const suffix of ["", "-wal", "-shm"]) {
    fs.rmSync(file + suffix, { force: true });
  }
  const db = openDatabase(file);
  migrate(db);
  const count = seed(db);
  db.close();
  return count;
}

// ---------------------------------------------------------------------------
// Maintenance helpers
// ---------------------------------------------------------------------------

// Copies the database to another file, e.g. server/notes.backup.db
// TODO: keep backups somewhere other than the server folder
export function backupDatabase(db, destination) {
  db.exec(`VACUUM INTO '${destination}'`);
  return destination;
}

export function listTables(db) {
  return db
    .prepare(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name",
    )
    .all()
    .map((row) => row.name);
}

export function schemaSql(db) {
  return db
    .prepare(
      "SELECT sql FROM sqlite_master WHERE sql IS NOT NULL AND name NOT LIKE 'sqlite_%' ORDER BY type DESC, name",
    )
    .all()
    .map((row) => row.sql + ";")
    .join("\n\n");
}
