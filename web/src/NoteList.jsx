import NoteCard from "./NoteCard.jsx";
import Button from "./components/Button.jsx";

export default function NoteList({ notes, hasMore, onLoadMore, onDelete }) {
  return (
    <section className="note-list">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} onDelete={onDelete} />
      ))}
      {hasMore && (
        <div className="note-list__more">
          <Button variant="secondary" onClick={onLoadMore}>
            Show more
          </Button>
        </div>
      )}
    </section>
  );
}
