import React, { useState } from 'react';
import AddTaskPage from './AddTaskPage';
import PendingTasksPage from './PendingTasksPage';

const TasksPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'add' | 'pending'>('add');

  return (
    <div className="h-full bg-slate-50 dark:bg-slate-900 flex flex-col">
      {/* Header with Tabs */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-6 pb-0">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Tasks Management
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">
              Create new tasks and manage your pending tasks
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setActiveTab('add')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'add'
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="material-icons-outlined text-base">add_circle_outline</span>
              Add Tasks
            </div>
          </button>
          
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'pending'
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="material-icons-outlined text-base">pending_actions</span>
              Pending Tasks
            </div>
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'add' && <AddTaskPage />}
        {activeTab === 'pending' && <PendingTasksPage />}
      </div>
    </div>
  );
};

export default TasksPage;