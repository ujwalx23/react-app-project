import React from 'react';
import { CheckSquare, Calendar } from 'lucide-react';

/**
 * Header Component
 * Displays application branding, current date, and task completion metrics.
 * 
 * @param {Object} props
 * @param {number} props.totalTasks - Total number of tasks
 * @param {number} props.activeTasks - Number of remaining active tasks
 * @param {number} props.completedTasks - Number of completed tasks
 */
const Header = ({ totalTasks, activeTasks, completedTasks }) => {
  // Format current date nicely
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric'
  });

  const completionPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <header className="header-wrapper glass-card">
      <div className="header-top">
        <div className="brand-section">
          <div className="logo-badge">
            <CheckSquare size={24} strokeWidth={2.5} />
          </div>
          <div className="brand-info">
            <h1>TaskFlow</h1>
            <p>React App Project &bull; EdQuest Assignment</p>
          </div>
        </div>
        <div className="date-badge">
          <Calendar size={14} />
          <span>{today}</span>
        </div>
      </div>

      {/* Task Summary Metrics */}
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-num">{totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-item">
          <div className="stat-num" style={{ color: '#f59e0b' }}>{activeTasks}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-item">
          <div className="stat-num" style={{ color: '#10b981' }}>{completedTasks}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      {/* Visual Completion Progress Bar */}
      {totalTasks > 0 && (
        <div className="progress-container">
          <div className="progress-info">
            <span>Overall Progress</span>
            <span>{completionPercentage}% completed</span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
