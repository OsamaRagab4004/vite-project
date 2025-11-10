import React from 'react';

const AIAssistanceSection: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900/70 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-6">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">AI Assistance</h3>
      <div className="flex flex-col sm:flex-row sm:items-center gap-6">
        <label className="flex items-center gap-3 cursor-pointer">
          <input 
            className="h-5 w-5 rounded border-slate-400 dark:border-slate-600 text-primary focus:ring-primary/50 bg-slate-100 dark:bg-slate-800" 
            type="checkbox"
          />
          <span className="text-sm font-medium">Enable AI priority & complexity detection</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input 
            className="h-5 w-5 rounded border-slate-400 dark:border-slate-600 text-primary focus:ring-primary/50 bg-slate-100 dark:bg-slate-800" 
            type="checkbox"
          />
          <span className="text-sm font-medium">Enable AI resource finder</span>
        </label>
      </div>
    </div>
  );
};

export default AIAssistanceSection;