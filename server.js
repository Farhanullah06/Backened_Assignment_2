import express from "express";
const app = express();
const PORT = 5000;

app.use(express.json());

let notes = [
  {
    id: 1,
    title: "Learn Express",
    content: "Practice CRUD APIs",
    createdAt: "2026-05-12",
  },
];

app.get("/notes", (req, res) => {
  res.json(notes);
});

// GET Single Note
app.get("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  res.json(note);
});

// POST Create Note
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  // Validation
  if (!title || !content) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const newNote = {
    id: notes.length + 1,
    title,
    content,
    createdAt: new Date().toISOString().split("T")[0],
  };

  notes.push(newNote);

  res.status(201).json({
    message: "Note created successfully",
    note: newNote,
  });
});

// PUT Update Note
app.put("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  const { title, content } = req.body;

  if (title) {
    note.title = title;
  }

  if (content) {
    note.content = content;
  }

  res.json({
    message: "Note updated successfully",
    note,
  });
});

// DELETE Note
app.delete("/notes/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      message: "Note not found",
    });
  }

  notes.splice(noteIndex, 1);

  res.json({
    message: "Note deleted successfully",
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});