import Button from "./components/Button.jsx";
import { formatDate } from "./utils/formatDate.js";

export default function NoteCard({ note, onDelete }) {
  return (
    <article className="note-card">
      <div className="note-card__header">
        <h3 className="note-card__title">{note.title}</h3>
        <div className="note-actions">
          <Button variant="danger" onClick={() => onDelete(note.id)}>
            Delete
          </Button>
        </div>
      </div>
      {note.body && <p className="note-card__body">{note.body}</p>}
      <div className="note-card__meta">
        <time dateTime={note.created_at}>{formatDate(note.created_at)}</time>
        {note.tags.length > 0 && (
          <ul className="tags">
            {note.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
