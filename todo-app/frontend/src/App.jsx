import React from 'react'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList.jsx'
import { createTodo, deleteTodo, getTodos, updateTodo } from './api.js'

export default function App() {
  const [todos, setTodos] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState(null)

  React.useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  async function handleCreate(data) {
    try {
      const todo = await createTodo(data)
      setTodos((prev) => [todo, ...prev])
    } catch (err) {
      setError(err.message)
    }
  }

  async function handleToggle(todo) {
    const updated = await updateTodo(todo.id, { completed: !todo.completed })
    setTodos((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    )
  }

  async function handleDelete(todo) {
    await deleteTodo(todo.id)
    setTodos((prev) => prev.filter((t) => t.id !== todo.id))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Tasks</h1>
        <p>Your full stack todo list</p>
      </header>
      <main>
        <TodoForm onSubmit={handleCreate} />
        {error && <p className="error">{error}</p>}
        {loading ? (
          <p className="empty">Loading...</p>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  )
}
