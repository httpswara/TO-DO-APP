const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// This is our "database" — just stored in memory for now
let todos = [];
let nextId = 1;

// GET all todos
app.get('/todos', (req, res) => {
  res.json(todos);
});

// CREATE a new todo
app.post('/todos', (req, res) => {
  const todo = {
    id: nextId++,
    text: req.body.text,
    completed: false
  };
  todos.push(todo);
  res.json(todo);
});

// UPDATE a todo (mark complete/incomplete)
app.put('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (!todo) return res.status(404).json({ error: 'Not found' });
  todo.completed = !todo.completed;
  res.json(todo);
});

// DELETE a todo
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.json({ message: 'Deleted' });
});

// Start the server
app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});