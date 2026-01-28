import { useState } from 'react'
import './TodoItem.css'

const TodoItem = ({
  todo,
  onToggle,
  onDelete,
  onEdit,
  isEditing,
  setEditing,
  cancelEditing
}) => {
  const [editText, setEditText] = useState(todo.text)

  const handleSubmit = (e) => {
    e.preventDefault()
    onEdit(todo.id, editText)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setEditText(todo.text)
      cancelEditing()
    }
  }

  if (isEditing) {
    return (
      <div className="todo-item editing">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="edit-input"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={() => onEdit(todo.id, editText)}
            autoFocus
          />
        </form>
      </div>
    )
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <label className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="checkmark"></span>
      </label>

      <span
        className="todo-text"
        onDoubleClick={setEditing}
      >
        {todo.text}
      </span>

      <div className="todo-actions">
        <button
          className="edit-button"
          onClick={setEditing}
          title="編集"
        >
          ✏️
        </button>
        <button
          className="delete-button"
          onClick={() => onDelete(todo.id)}
          title="削除"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

export default TodoItem