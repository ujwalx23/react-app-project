import React from 'react';
import { Search, Trash2 } from 'lucide-react';

/**
 * FilterBar Component
 * Provides filter pills (All, Active, Completed), search input, and clear completed action.
 * 
 * @param {Object} props
 * @param {string} props.filter - Current active filter ('all' | 'active' | 'completed')
 * @param {Function} props.onFilterChange - Callback function to change filter state
 * @param {string} props.searchQuery - Current search text query
 * @param {Function} props.onSearchChange - Callback function when search text changes
 * @param {number} props.completedCount - Number of completed items
 * @param {Function} props.onClearCompleted - Callback function to delete all completed tasks
 */
const FilterBar = ({
  filter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  completedCount,
  onClearCompleted
}) => {
  return (
    <div className="controls-wrapper">
      {/* Search Input Box */}
      <div className="search-box">
        <Search size={16} className="search-icon" />
        <input
          id="search-input"
          type="text"
          className="search-input"
          placeholder="Search your tasks..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Filter Tabs / Pills */}
      <div className="filter-pills">
        <button
          id="filter-all-btn"
          className={`pill-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button
          id="filter-active-btn"
          className={`pill-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => onFilterChange('active')}
        >
          Active
        </button>
        <button
          id="filter-completed-btn"
          className={`pill-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => onFilterChange('completed')}
        >
          Completed
        </button>
      </div>

      {/* Clear Completed Tasks Button */}
      {completedCount > 0 && (
        <button
          id="clear-completed-btn"
          className="btn-ghost-danger"
          onClick={onClearCompleted}
          title="Delete all completed tasks"
        >
          <Trash2 size={14} />
          <span>Clear Completed ({completedCount})</span>
        </button>
      )}
    </div>
  );
};

export default FilterBar;
