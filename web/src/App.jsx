import { useEffect, useState } from "react";
import { deleteNote, listNotes } from "./api.js";
import NoteForm from "./NoteForm.jsx";
import NoteList from "./NoteList.jsx";
import Footer from "./Footer.jsx";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [error, setError] = useState(null);

  async function loadFirstPage() {
    try {
      const data = await listNotes(1);
      setNotes(data.notes);
      setPage(1);
      setTotal(data.total);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadMore() {
    const data = await listNotes(page + 1);
    setNotes([...notes, ...data.notes]);
    setPage(page + 1);
    setTotal(data.total);
  }

  async function handleDelete(id) {
    await deleteNote(id);
    loadFirstPage();
  }

  useEffect(() => {
    loadFirstPage();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Notes</h1>
      </header>
      <main className="app-main">
        <NoteForm onCreated={loadFirstPage} />
        {error && <p className="error">Could not load notes ({error}).</p>}
        <NoteList
          notes={notes}
          hasMore={notes.length < total}
          onLoadMore={loadMore}
          onDelete={handleDelete}
        />
      </main>
      <Footer />
    </div>
  );
}
