import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TodoForm from './components/TodoForm';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';

// Local storage key for task persistence
const STORAGE_KEY = 'edquest_taskflow_todos_v1';

// Initial default sample tasks for a rich first-time experience
const INITIAL_TODOS = [
  {
    id: 'task-1',
    text: 'Review React functional components and hooks guide',
    completed: true,
    priority: 'high',
    category: 'Study',
    createdAt: 'Today at 10:00 AM'
  },
  {
    id: 'task-2',
    text: 'Implement separate reusable Todo components (Form, List, Item)',
    completed: true,
    priority: 'high',
    category: 'Work',
    createdAt: 'Today at 11:30 AM'
  },
  {
    id: 'task-3',
    text: 'Submit EdQuest React App Project assignment with README',
    completed: false,
    priority: 'high',
    category: 'Study',
    createdAt: 'Today at 2:15 PM'
  },
  {
    id: 'task-4',
    text: 'Plan weekend grocery shopping and meal prep',
    completed: false,
    priority: 'low',
    category: 'Personal',
    createdAt: 'Today at 3:45 PM'
  }
];

/**
 * App Component (Main Root Component)
 * Manages central application state, data persistence, and coordinates data flow down to child components.
 */
function App() {
  // -------------------------------------------------------------
  // 1. STATE MANAGEMENT (useState Hook)
  // -------------------------------------------------------------

  // Tasks state initialized from localStorage if available, or default sample tasks
  const [todos, setTodos] = useState(() => {
    try {
      const savedTodos = localStorage.getItem(STORAGE_KEY);
      return savedTodos ? JSON.parse(savedTodos) : INITIAL_TODOS;
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error);
      return INITIAL_TODOS;
    }
  });

  // Filter state: 'all' | 'active' | 'completed'
  const [filter, setFilter] = useState('all');

  // Search query state
  const [searchQuery, setSearchQuery] = useState('');

  // -------------------------------------------------------------
  // 2. SIDE EFFECTS (useEffect Hook)
  // -------------------------------------------------------------

  // Persist tasks to localStorage whenever `todos` state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (error) {
      console.error('Failed to save tasks to localStorage:', error);
    }
  }, [todos]);

  // -------------------------------------------------------------
  // 3. ACTION HANDLERS (Passed down as Props to Children)
  // -------------------------------------------------------------

  /**
   * Add a new task to state
   */
  const handleAddTodo = (text, priority = 'medium', category = 'General') => {
    const newTodo = {
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text,
      completed: false,
      priority,
      category,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Immutably prepend new task to state array
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  /**
   * Toggle task completion status
   */
  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * Delete a task by ID
   */
  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  /**
   * Bulk clear all completed tasks
   */
  const handleClearCompleted = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

  // -------------------------------------------------------------
  // 4. COMPUTED / DERIVED DATA
  // -------------------------------------------------------------

  const totalTasks = todos.length;
  const completedTasks = todos.filter((todo) => todo.completed).length;
  const activeTasks = totalTasks - completedTasks;

  // Filter and search computation
  const filteredTodos = todos.filter((todo) => {
    // Filter condition
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'active'
        ? !todo.completed
        : todo.completed;

    // Search condition
    const matchesSearch =
      searchQuery.trim() === '' ||
      todo.text.toLowerCase().includes(searchQuery.toLowerCase().trim()) ||
      (todo.category && todo.category.toLowerCase().includes(searchQuery.toLowerCase().trim()));

    return matchesFilter && matchesSearch;
  });

  return (
    <main className="app-container">
      {/* Header: Displays Branding, Date, and Metrics */}
      <Header
        totalTasks={totalTasks}
        activeTasks={activeTasks}
        completedTasks={completedTasks}
      />

      {/* TodoForm: Allows adding tasks with validation */}
      <TodoForm onAddTodo={handleAddTodo} />

      {/* Main List Section */}
      <section className="glass-card">
        {/* Controls: Search, Filters, and Clear Completed */}
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          completedCount={completedTasks}
          onClearCompleted={handleClearCompleted}
        />

        <div style={{ marginTop: '20px' }}>
          {/* TodoList: Maps through filtered items */}
          <TodoList
            todos={filteredTodos}
            onToggleTodo={handleToggleTodo}
            onDeleteTodo={handleDeleteTodo}
            filter={filter}
            searchQuery={searchQuery}
          />
        </div>
      </section>

      {/* Footer info */}
      <footer className="footer-info">
        <p>Built with React &bull; Props &bull; Hooks &bull; State Management</p>
      </footer>
    </main>
  );
}

export default App;
