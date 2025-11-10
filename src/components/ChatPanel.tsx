import React, { useState } from 'react';

const ChatPanel: React.FC = () => {
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle message sending logic here
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 flex flex-col h-[calc(100vh-80px)] max-h-[800px]">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-400" htmlFor="task-title">
          Task Title
        </label>
        <input 
          className="w-full text-base font-semibold bg-transparent border-none p-0 focus:ring-0 text-slate-900 dark:text-white" 
          id="task-title" 
          type="text" 
          defaultValue="Marketing Automation with AI Tools"
        />
      </div>
      
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
        <div className="flex justify-end">
          <div className="bg-primary text-white p-3 rounded-l-lg rounded-br-lg max-w-sm">
            <p className="text-sm">I want to learn about marketing automation with AI tools.</p>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-r-lg rounded-bl-lg max-w-sm">
            <p className="text-sm text-slate-800 dark:text-slate-200">
              Sure! Can I ask a few questions first? What's your current level of knowledge about marketing automation?
            </p>
          </div>
        </div>
        <div className="flex justify-end">
          <div className="bg-primary text-white p-3 rounded-l-lg rounded-br-lg max-w-sm">
            <p className="text-sm">I'm a beginner, but I know basic digital marketing.</p>
          </div>
        </div>
        <div className="flex justify-start">
          <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-r-lg rounded-bl-lg max-w-sm">
            <p className="text-sm text-slate-800 dark:text-slate-200">
              Great! What's your main goal for learning this—are you looking to improve your business, get a job, or build a project?
            </p>
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
          <span className="material-icons-outlined text-lg">check_circle</span>
          <span className="font-medium">Description is good.</span>
        </div>
        <div className="relative">
          <input 
            className="w-full rounded-lg pl-4 pr-12 py-3 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:border-primary focus:ring-primary/50 shadow-inner" 
            placeholder="Type your message..." 
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button 
            onClick={handleSendMessage}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-md bg-primary text-white hover:bg-primary/90 transition-colors"
          >
            <span className="material-icons-outlined">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;