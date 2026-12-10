import { Router } from "express";
import { slugify } from "../lib/slugify.js";

export const tagsRouter = Router();

// GET /api/tags -> [{ tag, count }], most used first
tagsRouter.get("/tags", (req, res) => {
  const rows = req.app.locals.db.prepare("SELECT tags FROM notes").all();

  const counts = {};
  for (const row of rows) {
    for (const tag of (row.tags || "").split(",")) {
      if (tag) counts[tag] = (counts[tag] || 0) + 1;
    }
  }

  const result = Object.entries(counts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
  res.json(result);
});

// PUT /api/notes/:id/tags  body: { tags: ["work", "Big Ideas"] } or { tags: "work,big ideas" }
tagsRouter.put("/notes/:id/tags", (req, res) => {
  const db = req.app.locals.db;
  const note = db.prepare("SELECT * FROM notes WHERE id = ?").get(req.params.id);
  if (!note) {
    return res.status(404).json({ error: "Note not found" });
  }

  let tags = req.body.tags;
  if (typeof tags === "string") tags = tags.split(",");
  if (!Array.isArray(tags)) {
    return res.status(400).json({ message: "tags must be an array" });
  }

  // Tags are slugs of 1-20 characters, at most 5 per note
  const clean = [];
  for (const tag of tags) {
    const slug = slugify(tag);
    if (slug.length === 0 || slug.length > 20) continue;
    clean.push(slug);
  }
  const finalTags = clean.slice(0, 5);

  db.prepare("UPDATE notes SET tags = ?, updated_at = ? WHERE id = ?").run(
    finalTags.join(","),
    new Date().toISOString(),
    note.id,
  );
  res.json({ id: note.id, tags: finalTags });
});
