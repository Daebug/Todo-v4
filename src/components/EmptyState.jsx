
import React from 'react';
import '../styles/EmptyState.css';

const EmptyState = () => {
  return (
    <div className="empty-state">
      <div className="empty-icon">📝</div>
      <h3>No tasks yet</h3>
      <p>Add some tasks to get started</p>
    </div>
  );
};

export default EmptyState;