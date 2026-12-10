import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { addNote, makeTestApp } from "./helpers.js";

let db;
let app;

beforeEach(() => {
  ({ db, app } = makeTestApp());
});

describe("GET /api/notes", () => {
  it("returns notes newest first with paging info", async () => {
    addNote(db, { title: "Older", createdAt: "2026-01-01T10:00:00.000Z" });
    addNote(db, { title: "Newer", createdAt: "2026-02-01T10:00:00.000Z" });

    const res = await request(app).get("/api/notes");

    expect(res.status).toBe(200);
    expect(res.body.total).toBe(2);
    expect(res.body.page).toBe(1);
    expect(res.body.limit).toBe(20);
    expect(res.body.notes.map((n) => n.title)).toEqual(["Newer", "Older"]);
  });

  it("respects limit on the first page", async () => {
    for (let i = 1; i <= 5; i++) addNote(db, { title: `Note ${i}` });

    const res = await request(app).get("/api/notes?limit=2");

    expect(res.body.notes).toHaveLength(2);
    expect(res.body.total).toBe(5);
  });

  it("splits tags into an array", async () => {
    addNote(db, { title: "Tagged", tags: "work,planning" });

    const res = await request(app).get("/api/notes");

    expect(res.body.notes[0].tags).toEqual(["work", "planning"]);
  });
});

describe("POST /api/notes", () => {
  it("creates a note", async () => {
    const res = await request(app)
      .post("/api/notes")
      .send({ title: "Groceries", body: "Milk, eggs", tags: ["home", "shopping"] });

    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      title: "Groceries",
      body: "Milk, eggs",
      tags: ["home", "shopping"],
    });
    expect(res.body.id).toBeTypeOf("number");
  });

  it("stores an empty body when none is given", async () => {
    const res = await request(app).post("/api/notes").send({ title: "Just a title" });

    expect(res.status).toBe(201);
    expect(res.body.body).toBe("");
    expect(res.body.tags).toEqual([]);
  });
});

describe("PUT /api/notes/:id", () => {
  it("updates the fields it is given", async () => {
    const id = addNote(db, { title: "Draft", body: "first version" });

    const res = await request(app).put(`/api/notes/${id}`).send({ body: "second version" });

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ id, title: "Draft", body: "second version" });
  });

  it("returns 404 for a note that doesn't exist", async () => {
    const res = await request(app).put("/api/notes/999").send({ title: "Nope" });

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "not found" });
  });
});

describe("DELETE /api/notes/:id", () => {
  it("deletes the note", async () => {
    const id = addNote(db, { title: "Temporary" });

    const res = await request(app).delete(`/api/notes/${id}`);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ deleted: true });
    const list = await request(app).get("/api/notes");
    expect(list.body.total).toBe(0);
  });
});
