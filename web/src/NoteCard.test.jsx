import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import NoteCard from "./NoteCard.jsx";

const note = {
  id: 3,
  title: "Groceries",
  body: "Milk, eggs",
  tags: ["home", "shopping"],
  created_at: "2026-01-15T12:00:00.000Z",
};

describe("NoteCard", () => {
  it("shows the title, body and tags", () => {
    render(<NoteCard note={note} onDelete={() => {}} />);

    expect(screen.getByRole("heading", { name: "Groceries" })).toBeTruthy();
    expect(screen.getByText("Milk, eggs")).toBeTruthy();
    expect(screen.getByText("home")).toBeTruthy();
    expect(screen.getByText("shopping")).toBeTruthy();
  });

  it("calls onDelete with the note id", () => {
    const onDelete = vi.fn();
    render(<NoteCard note={note} onDelete={onDelete} />);

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    expect(onDelete).toHaveBeenCalledWith(3);
  });
});
