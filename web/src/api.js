import { PAGE_SIZE } from "./config.js";

async function request(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
}

export function listNotes(page = 1) {
  return request(`/notes?page=${page}&limit=${PAGE_SIZE}`);
}

export function createNote(note) {
  return request("/notes", { method: "POST", body: JSON.stringify(note) });
}

export function updateNote(id, changes) {
  return request(`/notes/${id}`, { method: "PUT", body: JSON.stringify(changes) });
}

export function deleteNote(id) {
  return request(`/notes/${id}`, { method: "DELETE" });
}
