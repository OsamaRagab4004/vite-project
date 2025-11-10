import React from 'react';

const AttachmentsSection: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900/70 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-6">
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Attachments</h3>
      <div className="flex flex-wrap gap-4">
        <button className="flex items-center gap-2 py-2 px-4 rounded-md bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
          <span className="material-icons-outlined text-base">picture_as_pdf</span>
          Add PDF
        </button>
        <button className="flex items-center gap-2 py-2 px-4 rounded-md bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
          <span className="material-icons-outlined text-base">smart_display</span>
          Add YouTube Video
        </button>
        <button className="flex items-center gap-2 py-2 px-4 rounded-md bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
          <span className="material-icons-outlined text-base">link</span>
          Add Link
        </button>
      </div>
    </div>
  );
};

export default AttachmentsSection;