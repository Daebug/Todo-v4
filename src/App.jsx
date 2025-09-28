import { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Header from './components/Header';
import EmptyState from './components/EmptyState';

function App() {
  // Initialize tasks from localStorage or empty array
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('minimalTasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  
  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('minimalTasks', JSON.stringify(tasks));
  }, [tasks]);
  
  // Add a new task
  const addTask = (taskText) => {
    if (taskText.trim() === '') return;
    
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    setTasks([...tasks, newTask]);
  };
  
  // Toggle task completion status
  const toggleComplete = (taskId) => {
    setTasks(
      tasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };
  
  // Delete a task
  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };
  
  // Edit a task
  const editTask = (taskId, newText) => {
    setTasks(
      tasks.map(task =>
        task.id === taskId ? { ...task, text: newText } : task
      )
    );
  };
  
  // Clear all completed tasks
  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };
  
  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true; // 'all' filter
  });
  
  // Count active tasks
  const activeTaskCount = tasks.filter(task => !task.completed).length;
  
  return (
    <div className="app-container">
      <div className="todo-app">
        <Header 
          activeTaskCount={activeTaskCount} 
          filter={filter} 
          setFilter={setFilter}
          clearCompleted={clearCompleted}
          hasCompletedTasks={tasks.some(task => task.completed)}
        />
        
        <TaskForm addTask={addTask} />
        
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <TaskList
            tasks={filteredTasks}
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        )}
      </div>
    </div>
  );
}

export default App;