import { useState } from "react";
import Button from "./Button.jsx";

export default function NoteEditor({ onSave, initialTitle = "", initialBody = "" }) {
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState(initialBody);

  async function handleSave(event) {
    event.preventDefault();
    if (!title.trim()) return;

    await onSave({ title: title.trim(), body });
    setTitle("");
    setBody("");
  }

  return (
    <form className="note-editor" onSubmit={handleSave}>
      <label>
        Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" />
      </label>
      <label>
        Note
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={4}
          placeholder="Write something..."
        />
      </label>
      <Button type="submit">Save</Button>
    </form>
  );
}
