import React, { useState } from 'react';
import { PlusCircle, AlertCircle } from 'lucide-react';

/**
 * TodoForm Component
 * Manages the task input form, priority, category selection, and input validation.
 * 
 * @param {Object} props
 * @param {Function} props.onAddTodo - Callback function to add a new task to App state
 */
const TodoForm = ({ onAddTodo }) => {
  // Local state for the form inputs
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('General');
  const [errorMessage, setErrorMessage] = useState('');

  /**
   * Handle form submission
   * Validates against empty strings and calls the onAddTodo prop
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation: Prevent empty or whitespace-only tasks
    const trimmedText = text.trim();
    if (!trimmedText) {
      setErrorMessage('Please enter a task description before adding.');
      return;
    }

    // Call the parent callback prop with task data
    onAddTodo(trimmedText, priority, category);

    // Reset local form state
    setText('');
    setPriority('medium');
    setCategory('General');
    setErrorMessage('');
  };

  const handleInputChange = (e) => {
    setText(e.target.value);
    // Clear error message when user starts typing
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  return (
    <section className="glass-card">
      <form onSubmit={handleSubmit} className="todo-form">
        <div className="input-row">
          <input
            id="todo-input"
            type="text"
            className={`task-input ${errorMessage ? 'input-error' : ''}`}
            placeholder="Add a new task (e.g. Complete EdQuest React Assignment)..."
            value={text}
            onChange={handleInputChange}
            autoComplete="off"
          />
          <button id="add-task-btn" type="submit" className="btn-primary">
            <PlusCircle size={18} />
            <span>Add Task</span>
          </button>
        </div>

        {/* Inline Error Validation Banner */}
        {errorMessage && (
          <div className="error-banner" role="alert">
            <AlertCircle size={16} />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Priority and Category Selectors */}
        <div className="form-options-row">
          <div className="selector-group">
            <label htmlFor="priority-select" className="selector-label">Priority:</label>
            <select
              id="priority-select"
              className="custom-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="low">Low Priority 🟢</option>
              <option value="medium">Medium Priority 🟡</option>
              <option value="high">High Priority 🔴</option>
            </select>
          </div>

          <div className="selector-group">
            <label htmlFor="category-select" className="selector-label">Category:</label>
            <select
              id="category-select"
              className="custom-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="General">General 📌</option>
              <option value="Work">Work 💼</option>
              <option value="Study">Study 📚</option>
              <option value="Personal">Personal 🏠</option>
              <option value="Health">Health 🏃‍♂️</option>
            </select>
          </div>
        </div>
      </form>
    </section>
  );
};

export default TodoForm;
