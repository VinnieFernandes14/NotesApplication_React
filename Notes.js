import React, { useState, useEffect } from "react";
import axios from "axios";
import "./NotesCSS.css";

const Notes = () => {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = () => {
    axios.get("http://localhost:5000/notes").then((res) => {
      setNotes(res.data);
    });
  };

  const handleSubmit = (e) => {e.preventDefault();

    if (!note.trim()) return;

    axios
      .post("http://localhost:5000/notes", { text: note })
      .then(() => {
        fetchNotes();
        setNote("");
    });
  };

  return (
    <div className="notes-container">
      <h1>Notes App</h1>
      <form onSubmit={handleSubmit} className="notes-form">
        <input
          type="text"
          placeholder="Enter your note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button type="submit">Add Note</button>
      </form>

      <ul className="notes-list">
        {notes.map((n, index) => (
          <li key={index}>{n.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default Notes;
