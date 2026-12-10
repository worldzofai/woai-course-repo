import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { addNote, makeTestApp } from "./helpers.js";

let db;
let app;

beforeEach(() => {
  ({ db, app } = makeTestApp());
});

describe("GET /api/tags", () => {
  it("counts tags across notes, most used first", async () => {
    addNote(db, { title: "A", tags: "work,planning" });
    addNote(db, { title: "B", tags: "work" });
    addNote(db, { title: "C", tags: "" });

    const res = await request(app).get("/api/tags");

    expect(res.status).toBe(200);
    expect(res.body).toEqual([
      { tag: "work", count: 2 },
      { tag: "planning", count: 1 },
    ]);
  });
});

describe("PUT /api/notes/:id/tags", () => {
  it("replaces a note's tags with slugs", async () => {
    const id = addNote(db, { title: "Plan", tags: "old" });

    const res = await request(app)
      .put(`/api/notes/${id}/tags`)
      .send({ tags: ["Work", "Big Ideas"] });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ id, tags: ["work", "big-ideas"] });
  });

  it("returns 404 for a missing note", async () => {
    const res = await request(app)
      .put("/api/notes/42/tags")
      .send({ tags: ["x"] });

    expect(res.status).toBe(404);
  });
});
