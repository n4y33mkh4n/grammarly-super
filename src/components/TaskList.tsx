import React from 'react';
import type { Task } from '../types/task';
import { TaskItem } from './TaskItem';
import '../styles/TaskList.css';

interface TaskListProps {
  tasks: Task[];
  filter: 'all' | 'active' | 'completed';
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  filter,
  onToggleComplete,
  onDelete,
  onFilterChange,
}) => {
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'active') return !task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  return (
    <div className="task-list-container">
      <div className="task-stats">
        <p>
          Total: {totalCount} | Completed: {completedCount} | Active:{' '}
          {totalCount - completedCount}
        </p>
      </div>

      <div className="filter-buttons">
        <button
          className={`btn ${filter === 'all' ? 'btn-active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All ({totalCount})
        </button>
        <button
          className={`btn ${filter === 'active' ? 'btn-active' : ''}`}
          onClick={() => onFilterChange('active')}
        >
          Active ({totalCount - completedCount})
        </button>
        <button
          className={`btn ${filter === 'completed' ? 'btn-active' : ''}`}
          onClick={() => onFilterChange('completed')}
        >
          Completed ({completedCount})
        </button>
      </div>

      <div className="tasks">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDelete={onDelete}
            />
          ))
        ) : (
          <p className="no-tasks">
            {filter === 'all'
              ? 'No tasks yet. Add one to get started!'
              : `No ${filter} tasks.`}
          </p>
        )}
      </div>
    </div>
  );
};
