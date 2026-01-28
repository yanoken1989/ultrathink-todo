import { useState, useEffect } from 'react'
import TodoForm from './TodoForm'
import TodoList from './TodoList'
import TodoFilter from './TodoFilter'
import './TodoApp.css'

const TodoApp = () => {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    const savedTodos = localStorage.getItem('ultrathink-todos')
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('ultrathink-todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTodos([newTodo, ...todos])
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const editTodo = (id, newText) => {
    if (newText.trim() === '') {
      deleteTodo(id)
    } else {
      setTodos(todos.map(todo =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      ))
    }
    setEditingId(null)
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const completedCount = todos.filter(todo => todo.completed).length
  const activeCount = todos.filter(todo => !todo.completed).length

  return (
    <div className="todo-app">
      <header className="todo-header">
        <h1>🧠 UltraThink TODO</h1>
        <p>高度な思考のための TODO アプリ</p>
      </header>

      <TodoForm onAdd={addTodo} />

      <div className="todo-stats">
        <span className="stat">全体: {todos.length}</span>
        <span className="stat">完了: {completedCount}</span>
        <span className="stat">未完了: {activeCount}</span>
      </div>

      <TodoFilter
        currentFilter={filter}
        onFilterChange={setFilter}
      />

      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
        editingId={editingId}
        setEditingId={setEditingId}
      />

      {todos.length === 0 && (
        <div className="empty-state">
          <p>📝 最初のタスクを追加してみましょう</p>
        </div>
      )}
    </div>
  )
}

export default TodoApp