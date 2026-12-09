import express from "express";
import { TODOS } from "./todos.js";

const app = express();
const PORT = 4000;

app.use(express.json());

let todos = [...TODOS];
let nextId = 6;

app.get("/", (req, res) => {
  res.send("Server working");
});

app.get("/todos", (req, res) => {
  if (req.query.done !== undefined) {
    const isDone = req.query.done === "true";
    const filtered = todos.filter((todo) => todo.done === isDone);
    return res.json(filtered);
  }
  res.json(todos);
});

app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo олдсонгүй" });
  }

  res.json(todo);
});

app.post("/todos", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "Title хоосон байж болохгүй" });
  }

  const newTodo = {
    id: nextId,
    title: title.trim(),
    done: false,
  };

  nextId++;
  todos.push(newTodo);

  res.status(201).json(newTodo);
});

app.put("/todos/:id/toggle", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo олдсонгүй" });
  }

  const updatedTodo = { ...todo, done: !todo.done };
  todos = todos.map((item) => (item.id === id ? updatedTodo : item));

  res.json(updatedTodo);
});

app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find((item) => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo олдсонгүй" });
  }

  if (req.body.title !== undefined) {
    if (typeof req.body.title !== "string" || req.body.title.trim() === "") {
      return res.status(400).json({ error: "Title хоосон байж болохгүй" });
    }
  }

  const updatedTodo = {
    ...todo,
    ...req.body,
    id: todo.id,
  };

  if (req.body.title !== undefined) {
    updatedTodo.title = req.body.title.trim();
  }

  todos = todos.map((item) => (item.id === id ? updatedTodo : item));

  res.json(updatedTodo);
});

app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const deletedTodo = todos.find((item) => item.id === id);

  if (!deletedTodo) {
    return res.status(404).json({ error: "Todo олдсонгүй" });
  }

  todos = todos.filter((item) => item.id !== id);

  res.json(deletedTodo);
});

app.listen(PORT, () => {
  console.log(`Working http://localhost:${PORT}`);
});
