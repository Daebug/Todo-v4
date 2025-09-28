import React, { useState } from 'react';
import { TrashIcon, PencilIcon, CheckIcon, XMarkIcon } from './Icons';
import '../styles/TaskItem.css';

const TaskItem = ({ task, toggleComplete, deleteTask, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);
  
  const handleEdit = () => {
    setIsEditing(true);
    setEditedText(task.text);
  };
  
  const handleSaveEdit = () => {
    if (editedText.trim() !== '') {
      editTask(task.id, editedText);
      setIsEditing(false);
    }
  };
  
  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditedText(task.text);
  };
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  };
  
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="edit-input"
          />
          <button onClick={handleSaveEdit} className="save-btn" aria-label="Save">
            <CheckIcon />
          </button>
          <button onClick={handleCancelEdit} className="cancel-btn" aria-label="Cancel">
            <XMarkIcon />
          </button>
        </div>
      ) : (
        <>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleComplete(task.id)}
            className="task-checkbox"
          />
          <span className="task-text">{task.text}</span>
          <div className="task-actions">
            <button onClick={handleEdit} className="edit-btn" aria-label="Edit">
              <PencilIcon />
            </button>
            <button onClick={() => deleteTask(task.id)} className="delete-btn" aria-label="Delete">
              <TrashIcon />
            </button>
          </div>
        </>
      )}
    </li>
  );
};

export default TaskItem;