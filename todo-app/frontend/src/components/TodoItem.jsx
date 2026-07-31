import React from 'react'

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <label className="todo-check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />
        <span />
      </label>
      <div className="todo-body">
        <span className="todo-title">{todo.title}</span>
        {todo.description && (
          <span className="todo-description">{todo.description}</span>
        )}
      </div>
      <button className="todo-delete" onClick={() => onDelete(todo)}>
        Delete
      </button>
    </li>
  )
}
