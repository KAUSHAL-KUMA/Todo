const TodoList = ({
  todos = [],
  loading = false,
  onToggle,
  onDelete,
}) => {
  if (loading) {
    return (
      <div className="panel">
        <p>Loading your tasks...</p>
      </div>
    );
  }

  if (!todos.length) {
    return (
      <div className="panel empty-state">
        <p>No tasks yet. Add your first one!</p>
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => {
        const createdLabel = todo.createdAt
          ? new Date(todo.createdAt).toLocaleString()
          : 'Just now';

        return (
          <li
            key={todo._id}
            className={`todo-item ${todo.completed ? 'done' : ''}`}
          >
          <div>
            <label className="todo-checkbox">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle?.(todo)}
              />
              <span />
            </label>
            <div className="todo-content">
              <p className="todo-title">{todo.title}</p>
              {todo.description && (
                <p className="todo-description">{todo.description}</p>
              )}
              <p className="todo-meta">{createdLabel}</p>
            </div>
          </div>
          <button className="ghost" onClick={() => onDelete?.(todo)}>
            Delete
          </button>
        </li>
        );
      })}
    </ul>
  );
};

export default TodoList;

