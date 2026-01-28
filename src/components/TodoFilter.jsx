import './TodoFilter.css'

const TodoFilter = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { key: 'all', label: '全て' },
    { key: 'active', label: '未完了' },
    { key: 'completed', label: '完了済み' }
  ]

  return (
    <div className="todo-filter">
      {filters.map(filter => (
        <button
          key={filter.key}
          className={`filter-button ${currentFilter === filter.key ? 'active' : ''}`}
          onClick={() => onFilterChange(filter.key)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}

export default TodoFilter