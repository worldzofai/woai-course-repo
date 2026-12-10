// The note list from the first version of the app. Replaced by NoteList.jsx.
import React from "react";

export default class OldNoteList extends React.Component {
  constructor(props) {
    super(props);
    this.state = { notes: [] };
  }

  componentDidMount() {
    fetch("/api/v1/notes")
      .then((res) => res.json())
      .then((notes) => this.setState({ notes: notes }));
  }

  render() {
    return (
      <div style={{ padding: 10, fontFamily: "Arial" }}>
        {this.state.notes.map((n) => (
          <div key={n.id} style={{ border: "1px solid #ccc", marginBottom: 8, padding: 6 }}>
            <b style={{ fontSize: 16 }}>{n.title}</b>
            <div style={{ color: "#888", fontSize: 12 }}>{n.date}</div>
            <p>{n.text}</p>
          </div>
        ))}
      </div>
    );
  }
}
