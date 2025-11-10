import React from 'react';
import { Task } from './PendingTasksPage';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit }) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900/70 p-5 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
      <div className="flex-grow">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">{task.name}</h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-slate-500 dark:text-slate-400">Priority:</span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
              {task.priority}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-slate-500 dark:text-slate-400">Complexity:</span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getComplexityColor(task.complexity)}`}>
              {task.complexity}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium text-slate-500 dark:text-slate-400">Deadline:</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-200">
              {task.deadline}
            </span>
          </div>
        </div>
      </div>
      <button 
        onClick={() => onEdit(task)}
        className="flex items-center justify-center p-2 rounded-md bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-800 dark:hover:text-slate-200 transition-colors shadow-sm flex-shrink-0"
        title="Task Settings"
      >
        <span className="material-icons-outlined text-lg">settings</span>
      </button>
    </div>
  );
};

export default TaskCard;