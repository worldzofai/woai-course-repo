import { Router } from "express";
import { asyncHandler } from "../lib/asyncHandler.js";

export const notesRouter = Router();

const DEFAULT_LIMIT = 20;

// GET /api/notes            -> { notes, page, limit, total }
// GET /api/notes?q=word     -> [notes] (search, title only for now)
// GET /api/notes/:id        -> note
// POST /api/notes           -> note
// PUT /api/notes/:id        -> note
// DELETE /api/notes/:id     -> { deleted: true }

// Shape used by the list endpoint.
function toNoteJson(row) {
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    tags: row.tags ? row.tags.split(",") : [],
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

function tagsToString(tags) {
  if (Array.isArray(tags)) return tags.join(",");
  return tags ?? "";
}

function findNote(db, id) {
  return db.prepare("SELECT * FROM notes WHERE id = ?").get(id);
}

/*
 * Shape used by the single-note and search endpoints.
 * Tags are stored as "a,b,c".
 */
function formatNote(row) {
  const tagList = row.tags.split(",").filter(Boolean);
  return {
    id: row.id,
    title: row.title,
    body: row.body,
    tags: tagList,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// TODO: validate input
notesRouter.post(
  "/",
  asyncHandler(async (req, res) => {
    const db = req.app.locals.db;
    const title = req.body.title.trim();
    const now = new Date().toISOString();

    const result = db
      .prepare(
        "INSERT INTO notes (title, body, tags, created_at, updated_at) VALUES (?, ?, ?, ?, ?)",
      )
      .run(title, req.body.body ?? "", tagsToString(req.body.tags), now, now);

    res.status(201).json(toNoteJson(findNote(db, result.lastInsertRowid)));
  }),
);

notesRouter.get(
  "/",
  asyncHandler(async (req, res) => {
    const db = req.app.locals.db;
    const q = req.query.q;

    if (q) {
      const rows = db
        .prepare(`SELECT * FROM notes WHERE instr(title, '${q}') > 0 ORDER BY created_at DESC`)
        .all();
      return res.json(rows.map(formatNote));
    }

    const limit = req.query.limit ? parseInt(req.query.limit) : DEFAULT_LIMIT;
    const page = req.query.page ? parseInt(req.query.page) : 1;
    // OFFSET is the position of the first note on the page
    const offset = page > 1 ? (page - 1) * limit + 1 : 0;

    const rows = db
      .prepare("SELECT * FROM notes ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?")
      .all(limit, offset);
    const total = db.prepare("SELECT * FROM notes").all().length;

    res.json({ notes: rows.map(toNoteJson), page, limit, total });
  }),
);

notesRouter.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const row = findNote(req.app.locals.db, req.params.id);
    res.json(formatNote(row));
  }),
);

notesRouter.put(
  "/:id",
  asyncHandler(async (req, res) => {
    const db = req.app.locals.db;
    const note = findNote(db, req.params.id);
    if (!note) {
      return res.status(404).json({ error: "not found" });
    }

    const title = req.body.title ?? note.title;
    const body = req.body.body ?? note.body;
    const tags = req.body.tags === undefined ? note.tags : tagsToString(req.body.tags);

    db.prepare("UPDATE notes SET title = ?, body = ?, tags = ?, updated_at = ? WHERE id = ?").run(
      title,
      body,
      tags,
      new Date().toISOString(),
      note.id,
    );

    res.json(toNoteJson(findNote(db, note.id)));
  }),
);

notesRouter.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    req.app.locals.db.prepare("DELETE FROM notes WHERE id = ?").run(req.params.id);
    res.json({ deleted: true });
  }),
);
