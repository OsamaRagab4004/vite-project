import React from 'react';

interface TaskFormSectionProps {
  priority: string;
  setPriority: (priority: string) => void;
  complexity: string;
  setComplexity: (complexity: string) => void;
}

const TaskFormSection: React.FC<TaskFormSectionProps> = ({ 
  priority, 
  setPriority, 
  complexity, 
  setComplexity 
}) => {
  const PriorityButton = ({ value, label }: { value: string; label: string }) => (
    <button 
      onClick={() => setPriority(value)}
      className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
        priority === value ? 'bg-primary text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700'
      }`}
    >
      {label}
    </button>
  );

  const ComplexityButton = ({ value, label }: { value: string; label: string }) => (
    <button 
      onClick={() => setComplexity(value)}
      className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
        complexity === value ? 'bg-primary text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="bg-white dark:bg-slate-900/70 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Priority</label>
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shadow-inner">
            <PriorityButton value="Low" label="Low" />
            <PriorityButton value="Medium" label="Medium" />
            <PriorityButton value="High" label="High" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Complexity</label>
          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shadow-inner">
            <ComplexityButton value="Low" label="Low" />
            <ComplexityButton value="Medium" label="Medium" />
            <ComplexityButton value="High" label="High" />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300" htmlFor="deadline">Deadline</label>
          <input 
            className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary focus:ring-primary/50 shadow-sm" 
            id="deadline" 
            type="date" 
            defaultValue="2024-12-31"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300" htmlFor="time-estimation">Time Estimation</label>
          <input 
            className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary focus:ring-primary/50 shadow-sm" 
            id="time-estimation" 
            type="time" 
            defaultValue="05:00"
          />
          <p className="text-xs text-slate-500 mt-2">Format: hours:minutes (min 30 minutes, max 20 hours)</p>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300" htmlFor="subject">Subject (Optional)</label>
        <input 
          className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary focus:ring-primary/50 shadow-sm" 
          id="subject" 
          type="text" 
          defaultValue="AI Automation"
        />
      </div>
    </div>
  );
};

export default TaskFormSection;