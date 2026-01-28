import TodoItem from './TodoItem'
import './TodoList.css'

const TodoList = ({ todos, onToggle, onDelete, onEdit, editingId, setEditingId }) => {
  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          isEditing={editingId === todo.id}
          setEditing={() => setEditingId(todo.id)}
          cancelEditing={() => setEditingId(null)}
        />
      ))}
    </div>
  )
}

export default TodoList