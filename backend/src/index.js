
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Dummy in-memory store
let notes = [];
let id = 1;

app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });

  const note = { id: id++, title, content };
  notes.push(note);
  res.json(note);
});

app.delete("/api/notes/:id", (req, res) => {
  const noteId = Number(req.params.id);
  notes = notes.filter(n => n.id !== noteId);
  res.json({ deleted: noteId });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log("Backend running on port", port));
