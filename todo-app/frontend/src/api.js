const API_BASE = import.meta.env.VITE_API_BASE ?? '/api'

async function request(path, options = {}) {
  const resp = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  })
  if (resp.status === 204) return null
  const body = await resp.json()
  if (!resp.ok) throw new Error(body.detail ?? 'Request failed')
  return body
}

export const getTodos = () => request('/todos')

export const createTodo = (todo) =>
  request('/todos', { method: 'POST', body: JSON.stringify(todo) })

export const updateTodo = (id, patch) =>
  request(`/todos/${id}`, { method: 'PUT', body: JSON.stringify(patch) })

export const deleteTodo = (id) =>
  request(`/todos/${id}`, { method: 'DELETE' })
