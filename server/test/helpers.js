import { databasePath, openDatabase } from "../db.js";
import { createApp } from "../server.js";

// Tests use the local database. Run `npm run reset-db` first if the tables are missing.
export function makeTestApp() {
  const db = openDatabase(databasePath());
  db.exec("DELETE FROM note_shares; DELETE FROM notes;");
  return { db, app: createApp(db) };
}

export function addNote(db, { title, body = "", tags = "", createdAt = new Date().toISOString() }) {
  const result = db
    .prepare("INSERT INTO notes (title, body, tags, created_at, updated_at) VALUES (?, ?, ?, ?, ?)")
    .run(title, body, tags, createdAt, createdAt);
  return Number(result.lastInsertRowid);
}
