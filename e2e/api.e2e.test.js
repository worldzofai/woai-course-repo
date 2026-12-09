import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const port = 3900 + Math.floor(Math.random() * 90);
const base = `http://localhost:${port}`;
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "notes-e2e-"));
let server;

async function waitForServer() {
  for (let i = 0; i < 100; i++) {
    try {
      const res = await fetch(`${base}/api/notes`);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error("API did not start");
}

beforeAll(async () => {
  server = spawn(process.execPath, ["--disable-warning=ExperimentalWarning", "server/index.js"], {
    env: {
      ...process.env,
      PORT: String(port),
      DATABASE_PATH: path.join(tmpDir, "notes.db"),
      LOG_FILE: "",
    },
    stdio: "ignore",
  });
  await waitForServer();
});

afterAll(async () => {
  if (server && server.exitCode === null) {
    const exited = new Promise((resolve) => server.once("exit", resolve));
    server.kill();
    await exited;
  }
  fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
});

describe("notes API, end to end", () => {
  it("starts with the sample notes", async () => {
    const data = await (await fetch(`${base}/api/notes`)).json();
    expect(data.total).toBe(26);
    expect(data.notes).toHaveLength(20);
  });

  it("creates, updates and deletes a note", async () => {
    const created = await fetch(`${base}/api/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "From the e2e suite", tags: ["test"] }),
    });
    expect(created.status).toBe(201);
    const note = await created.json();

    const updated = await fetch(`${base}/api/notes/${note.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body: "Updated" }),
    });
    expect((await updated.json()).body).toBe("Updated");

    const removed = await fetch(`${base}/api/notes/${note.id}`, { method: "DELETE" });
    expect(await removed.json()).toEqual({ deleted: true });
  });

  it("lists tags with counts", async () => {
    const tags = await (await fetch(`${base}/api/tags`)).json();
    expect(tags[0]).toEqual({ tag: "work", count: 9 });
  });

  it("returns JSON 404s for unknown API routes", async () => {
    const res = await fetch(`${base}/api/nope`);
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "not found" });
  });
});
