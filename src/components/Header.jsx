import React from 'react';
import '../styles/Header.css';

const Header = ({ activeTaskCount, filter, setFilter, clearCompleted, hasCompletedTasks }) => {
  return (
    <header className="header">
      <h1>MinimalTasks</h1>
      
      <div className="task-info">
        <span className="task-count">{activeTaskCount} items left</span>
        
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'active' ? 'active' : ''} 
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={filter === 'completed' ? 'active' : ''} 
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
        
        {hasCompletedTasks && (
          <button 
            className="clear-completed" 
            onClick={clearCompleted}
          >
            Clear completed
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;