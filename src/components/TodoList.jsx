import React from 'react';
import TodoItem from './TodoItem';
import { Inbox, CheckCircle2, SearchX } from 'lucide-react';

/**
 * TodoList Component
 * Container component that maps over the list of tasks or renders an appropriate empty state.
 * 
 * @param {Object} props
 * @param {Array} props.todos - Array of task objects
 * @param {Function} props.onToggleTodo - Callback to toggle task status
 * @param {Function} props.onDeleteTodo - Callback to delete a task
 * @param {string} props.filter - Current active filter ('all' | 'active' | 'completed')
 * @param {string} props.searchQuery - Current search query
 */
const TodoList = ({ todos, onToggleTodo, onDeleteTodo, filter, searchQuery }) => {
  // Empty State Rendering
  if (todos.length === 0) {
    let icon = <Inbox size={32} />;
    let title = 'No tasks found';
    let description = 'Add a new task above to get started!';

    if (searchQuery) {
      icon = <SearchX size={32} />;
      title = 'No matching tasks';
      description = `No tasks matching "${searchQuery}" found. Try another search keyword.`;
    } else if (filter === 'completed') {
      icon = <CheckCircle2 size={32} />;
      title = 'No completed tasks yet';
      description = 'Complete some tasks from your list to see them here.';
    } else if (filter === 'active') {
      icon = <CheckCircle2 size={32} />;
      title = 'All caught up!';
      description = 'You have no active pending tasks. Great job!';
    }

    return (
      <div className="empty-state">
        <div className="empty-icon-wrapper">
          {icon}
        </div>
        <h3 className="empty-title">{title}</h3>
        <p className="empty-desc">{description}</p>
      </div>
    );
  }

  // Render list of TodoItems
  return (
    <div id="todo-list" className="todo-list-container">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </div>
  );
};

export default TodoList;
