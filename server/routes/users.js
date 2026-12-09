import { Router } from "express";

// Users were added for the shared-notebooks feature, which was never finished.
// The web app doesn't call these routes yet.
export const usersRouter = Router();

usersRouter.get("/", (req, res) => {
  const users = req.app.locals.db
    .prepare("SELECT id, name, email, created_at FROM users ORDER BY id")
    .all();
  res.json(users);
});

usersRouter.post("/", (req, res) => {
  const db = req.app.locals.db;
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim().toLowerCase();

  if (!name || name.length > 50) {
    return res.status(400).json({ error: "name is required (max 50 characters)" });
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).json({ error: "email is invalid" });
  }
  if (db.prepare("SELECT id FROM users WHERE email = ?").get(email)) {
    return res.status(409).json({ error: "email already registered" });
  }

  const result = db
    .prepare("INSERT INTO users (name, email, created_at) VALUES (?, ?, ?)")
    .run(name, email, new Date().toISOString());
  res
    .status(201)
    .json(
      db
        .prepare("SELECT id, name, email, created_at FROM users WHERE id = ?")
        .get(result.lastInsertRowid),
    );
});
