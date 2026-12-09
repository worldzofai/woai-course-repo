import { createNote } from "./api.js";
import NoteEditor from "./components/NoteEditor.jsx";

export default function NoteForm({ onCreated }) {
  async function save(note) {
    await createNote(note);
    onCreated?.();
  }

  return (
    <section className="note-form">
      <h2>New note</h2>
      <NoteEditor onSave={save} />
    </section>
  );
}
