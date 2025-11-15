
import React, { useEffect, useState } from "react";

function App() {
  const API = process.env.REACT_APP_API || "http://localhost:4000";
  const [notes, setNotes] = useState([]);
  const [form, setForm] = useState({ title: "", content: "" });

  const fetchNotes = async () => {
    const r = await fetch(API + "/api/notes");
    setNotes(await r.json());
  };

  const createNote = async () => {
    await fetch(API + "/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setForm({ title: "", content: "" });
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await fetch(API + "/api/notes/" + id, { method: "DELETE" });
    fetchNotes();
  };

  useEffect(() => { fetchNotes(); }, []);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Cloud Notes (React)</h1>
      <input
        placeholder="Title"
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        placeholder="Content"
        value={form.content}
        onChange={e => setForm({ ...form, content: e.target.value })}
      />
      <button onClick={createNote}>Create</button>

      <h2>Notes</h2>
      {notes.map(n => (
        <div key={n.id} style={{ border:"1px solid #ccc", padding:10, marginBottom:10 }}>
          <strong>{n.title}</strong>
          <p>{n.content}</p>
          <button onClick={() => deleteNote(n.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
