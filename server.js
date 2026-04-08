const express = require('express');
const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Logger Middleware
app.use((req, res, next) => {
  console.log(`${req.method} request to ${req.url}`);
  next();
});

// Dummy Data
let tasks = [
  { id: 1, title: "Learn Express", completed: false }
];

// 🏠 Home Route (IMPORTANT - fixes "Cannot GET /")
app.get('/', (req, res) => {
  res.send("🚀 Welcome to Task Manager API");
});

// 📌 GET all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// ➕ POST new task
app.post('/tasks', (req, res) => {
  if (!req.body.title) {
    return res.status(400).send("Title is required");
  }

  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// ✏️ PUT update task
app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id == req.params.id);

  if (!task) {
    return res.status(404).send("Task not found");
  }

  task.title = req.body.title || task.title;
  task.completed = req.body.completed ?? task.completed;

  res.json(task);
});

// ❌ DELETE task
app.delete('/tasks/:id', (req, res) => {
  const exists = tasks.find(t => t.id == req.params.id);

  if (!exists) {
    return res.status(404).send("Task not found");
  }

  tasks = tasks.filter(t => t.id != req.params.id);
  res.send("Task deleted successfully");
});

// 🚀 Start server
app.listen(PORT, () => {
  console.log(`🔥 Server running on http://localhost:${PORT}`);
});