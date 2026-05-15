import React, { useState } from 'react';
import '../styles/TaskForm.css';

interface TaskFormProps {
  onAddTask: (title: string, description?: string) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (title.trim() === '') {
      alert('Please enter a task title');
      return;
    }

    onAddTask(title, description || undefined);
    setTitle('');
    setDescription('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input"
        />
      </div>
      
      <div className="form-group">
        <textarea
          placeholder="Enter task description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="form-textarea"
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Add Task
      </button>
    </form>
  );
};
