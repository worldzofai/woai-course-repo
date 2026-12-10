import fs from "node:fs";
import { describe, expect, it } from "vitest";
import request from "supertest";
import { makeTestApp } from "./helpers.js";

const rootPackage = JSON.parse(
  fs.readFileSync(new URL("../../package.json", import.meta.url), "utf8"),
);

describe("GET /api/health", () => {
  it("returns ok and the version from the root package.json", async () => {
    const { app } = makeTestApp();

    const res = await request(app).get("/api/health");

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: "ok", version: rootPackage.version });
    expect(res.body.version).toMatch(/^\d+\.\d+\.\d+/);
  });
});
