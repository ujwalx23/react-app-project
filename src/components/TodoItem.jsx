import React from 'react';
import { Check, Trash2, Clock } from 'lucide-react';

/**
 * TodoItem Component
 * Renders an individual task item with toggle, delete actions, and metadata badges.
 * 
 * @param {Object} props
 * @param {Object} props.todo - Task data object { id, text, completed, priority, category, createdAt }
 * @param {Function} props.onToggleTodo - Callback function to toggle completion status
 * @param {Function} props.onDeleteTodo - Callback function to delete the task
 */
const TodoItem = ({ todo, onToggleTodo, onDeleteTodo }) => {
  const { id, text, completed, priority, category, createdAt } = todo;

  return (
    <div
      id={`todo-item-${id}`}
      className={`todo-item ${completed ? 'completed' : ''}`}
    >
      <div className="todo-left">
        {/* Checkbox Trigger Button */}
        <button
          id={`toggle-btn-${id}`}
          type="button"
          className={`checkbox-custom ${completed ? 'checked' : ''}`}
          onClick={() => onToggleTodo(id)}
          aria-label={completed ? 'Mark task as incomplete' : 'Mark task as complete'}
        >
          {completed && <Check size={14} strokeWidth={3} />}
        </button>

        {/* Task Details & Content */}
        <div className="todo-content">
          <span className="todo-text">{text}</span>
          <div className="todo-metadata">
            {/* Priority Badge */}
            <span className={`meta-tag priority-${priority}`}>
              {priority}
            </span>

            {/* Category Badge */}
            {category && (
              <span className="meta-tag category-tag">
                {category}
              </span>
            )}

            {/* Timestamp */}
            {createdAt && (
              <span className="meta-date" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={12} />
                {createdAt}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="todo-right">
        {/* Delete Action Button */}
        <button
          id={`delete-btn-${id}`}
          type="button"
          className="btn-delete"
          onClick={() => onDeleteTodo(id)}
          title="Delete task"
          aria-label={`Delete task ${text}`}
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
