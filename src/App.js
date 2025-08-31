import React, { useState, useCallback, useMemo } from 'react';
import './App.css';

const FILTER_TYPES = {
  ALL: 'All',
  ACTIVE: 'Active', 
  COMPLETED: 'Completed'
};

const App = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Тестовое задание', completed: false },
    { id: 2, text: 'Прекрасный код', completed: true },
    { id: 3, text: 'Покрытие тестами', completed: false }
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState(FILTER_TYPES.ALL);

  const addTodo = useCallback((e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (newTodo.trim()) {
      setTodos(prev => [
        ...prev,
        {
          id: Date.now(),
          text: newTodo.trim(),
          completed: false
        }
      ]);
      setNewTodo('');
    }
  }, [newTodo]);

  const toggleTodo = useCallback((id) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(todo => !todo.completed));
  }, []);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case FILTER_TYPES.ACTIVE:
        return todos.filter(todo => !todo.completed);
      case FILTER_TYPES.COMPLETED:
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  const activeTodosCount = useMemo(() => 
    todos.filter(todo => !todo.completed).length, 
    [todos]
  );

  const completedTodosCount = useMemo(() =>
    todos.filter(todo => todo.completed).length,
    [todos]
  );

  return (
    <div className="todo-app">
      <div className="todo-header">
        <h1>todos</h1>
      </div>

      <div className="todo-main">
        <div className="todo-input-container">
          <input
            type="text"
            className="todo-input"
            placeholder="What needs to be done?"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={addTodo}
            autoFocus
          />
          <div className="todo-input-chevron">❯</div>
        </div>

        {todos.length > 0 && (
          <>
            <ul className="todo-list">
              {filteredTodos.map(todo => (
                <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
                  <div className="todo-content">
                    <button
                      className={`todo-toggle ${todo.completed ? 'checked' : ''}`}
                      onClick={() => toggleTodo(todo.id)}
                      aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
                    >
                      {todo.completed && <span className="checkmark">✓</span>}
                    </button>
                    <span className="todo-text">{todo.text}</span>
                  </div>
                </li>
              ))}
            </ul>

            <div className="todo-footer">
              <span className="todo-count">
                {activeTodosCount} item{activeTodosCount !== 1 ? 's' : ''} left
              </span>

              <div className="todo-filters">
                {Object.values(FILTER_TYPES).map(filterType => (
                  <button
                    key={filterType}
                    className={`filter-btn ${filter === filterType ? 'selected' : ''}`}
                    onClick={() => setFilter(filterType)}
                  >
                    {filterType}
                  </button>
                ))}
              </div>

              {completedTodosCount > 0 && (
                <button 
                  className="clear-completed"
                  onClick={clearCompleted}
                >
                  Clear completed
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default App;