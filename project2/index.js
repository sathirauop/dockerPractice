const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3001
const DATA_FILE = path.join(__dirname, 'data', 'todos.json')

app.use(cors())
app.use(express.json())

function readTodos() {
  if (!fs.existsSync(DATA_FILE)) return []
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'))
}

function writeTodos(todos) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true })
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2))
}

// Get all todos
app.get('/todos', (req, res) => {
  res.json(readTodos())
})

// Add a todo
app.post('/todos', (req, res) => {
  const { text } = req.body
  if (!text || !text.trim()) return res.status(400).json({ error: 'text is required' })

  const todos = readTodos()
  const newTodo = { id: Date.now(), text: text.trim(), completed: false }
  todos.push(newTodo)
  writeTodos(todos)
  res.status(201).json(newTodo)
})

// Toggle completed
app.patch('/todos/:id', (req, res) => {
  const todos = readTodos()
  const todo = todos.find(t => t.id === Number(req.params.id))
  if (!todo) return res.status(404).json({ error: 'todo not found' })

  todo.completed = !todo.completed
  writeTodos(todos)
  res.json(todo)
})

// Delete a todo
app.delete('/todos/:id', (req, res) => {
  const todos = readTodos()
  const filtered = todos.filter(t => t.id !== Number(req.params.id))
  writeTodos(filtered)
  res.status(204).send()
})

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))
