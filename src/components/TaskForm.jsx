import React, { useState } from 'react';
import '../styles/TaskForm.css';

const TaskForm = ({ addTask }) => {
  const [taskText, setTaskText] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskText.trim() !== '') {
      addTask(taskText);
      setTaskText('');
    }
  };
  
  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        className="task-input"
      />
      <button type="submit" className="add-button">
        Add
      </button>
    </form>
  );
};

export default TaskForm;