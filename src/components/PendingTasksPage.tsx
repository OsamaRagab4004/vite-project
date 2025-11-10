import React, { useState } from 'react';
import TaskCard from './TaskCard';
import TwoStepTaskModal from './TwoStepTaskModal';

export interface Task {
  id: number;
  name: string;
  priority: string;
  complexity: string;
  deadline: string;
}

const PendingTasksPage: React.FC = () => {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isCreatingMilestones, setIsCreatingMilestones] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      name: "Brand Positioning and Messaging",
      priority: "High",
      complexity: "Medium", 
      deadline: "2025-12-15"
    },
    {
      id: 2,
      name: "Marketing Automation with AI Tools",
      priority: "Medium",
      complexity: "High",
      deadline: "2025-12-01"
    },
    {
      id: 3,
      name: "AI-Powered Customer Segmentation and Insights",
      priority: "Medium",
      complexity: "Low",
      deadline: "2025-12-20"
    }
  ]);

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setEditModalOpen(true);
  };

  const handleSaveTask = (updatedTask: Task) => {
    setTasks(tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
    setEditModalOpen(false);
    setEditingTask(null);
  };

  const handleCloseModal = () => {
    setEditModalOpen(false);
    setEditingTask(null);
  };

  const handleCreateMilestones = async () => {
    setIsCreatingMilestones(true);
    
    // Simulate API call with 2 second delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsCreatingMilestones(false);
    setShowSuccessPopup(true);
    
    // Auto-hide success popup after 3 seconds
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 3000);
  };

  return (
    <>
                  <main className="p-4 sm:p-6 lg:p-10">
        <div className="max-w-7xl mx-auto flex flex-col min-h-full">
          <div className="flex-grow">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Pending Tasks</h1>
            <div className="space-y-4">
              {tasks.map((task) => (
                <TaskCard 
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                />
              ))}
            </div>
          </div>
          <div className="pt-6 pb-6">
            <button 
              onClick={handleCreateMilestones}
              disabled={isCreatingMilestones}
              className="w-full py-3 px-6 rounded-lg bg-emerald-500 text-white font-semibold text-base shadow-lg hover:bg-emerald-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isCreatingMilestones ? (
                <>
                  <span className="material-icons-outlined animate-spin">refresh</span>
                  <span>Creating Milestones...</span>
                </>
              ) : (
                'Create Milestones'
              )}
            </button>
          </div>
        </div>
      </main>

      {/* Loading Popup */}
      {isCreatingMilestones && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-8 max-w-sm w-full mx-4">
            <div className="flex flex-col items-center gap-4">
              <span className="material-icons-outlined text-6xl text-emerald-500 animate-spin">refresh</span>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Creating Milestones</h3>
              <p className="text-slate-600 dark:text-slate-400 text-center">Please wait while we generate your milestones...</p>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-8 max-w-sm w-full mx-4">
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                <span className="material-icons-outlined text-4xl text-emerald-500">check_circle</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Success!</h3>
              <p className="text-slate-600 dark:text-slate-400 text-center">Milestones created successfully</p>
              <button
                onClick={() => setShowSuccessPopup(false)}
                className="mt-2 px-6 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {editModalOpen && editingTask && (
        <TwoStepTaskModal 
          task={editingTask} 
          onSave={handleSaveTask} 
          onClose={handleCloseModal} 
        />
      )}
    </>
  );
};

export default PendingTasksPage;