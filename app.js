import express from "express";
import * as db from "./data/db.js";

const PORT = 3080;
const app = express();

app.use(express.json());

app.get("/posts", (req, res) => {
  res.status(200).json(db.getAllPosts());
});

app.get("/posts/:id", (req, res) => {
  const id = +req.params.id;
  const post = db.getPostById(id);
  if (!post) {
    return res.status(404).json({ error: "Poszt nem található!" });
  }
  res.status(200).json(post);
});

app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: "Poszt adat hiány!" });
  }
  const newPost = db.saveNewPost(title, content);
  res.status(201).json(newPost);
});

app.delete("/posts/:id", (req, res) => {
  const id = +req.params.id;
  if (!post) {
    return res.status(404).json({ error: "Poszt nem található!" });
  }
  db.deletePost(id);
  res.status(204).json({ message: "Poszt sikeresen törölve!" });
});

app.listen(PORT, () => {
  console.log(`Server runs on http://localhost:${PORT}`);
});
