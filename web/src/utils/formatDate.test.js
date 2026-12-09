import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate.js";

describe("formatDate", () => {
  it("formats a timestamp as a short date", () => {
    expect(formatDate("2026-02-28T23:30:00.000Z")).toBe("Mar 1, 2026");
  });

  it("returns an empty string for a missing date", () => {
    expect(formatDate(null)).toBe("");
    expect(formatDate(undefined)).toBe("");
  });
});
