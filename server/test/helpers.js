import { openDatabase, migrate } from "../db.js";
import { createApp } from "../server.js";

// Every test file gets its own in-memory database, so tests never touch server/notes.db.
export function makeTestApp() {
  const db = openDatabase(":memory:");
  migrate(db);
  return { db, app: createApp(db) };
}

export function addNote(db, { title, body = "", tags = "", createdAt = new Date().toISOString() }) {
  const result = db
    .prepare("INSERT INTO notes (title, body, tags, created_at, updated_at) VALUES (?, ?, ?, ?, ?)")
    .run(title, body, tags, createdAt, createdAt);
  return Number(result.lastInsertRowid);
}
