import React, { useState } from 'react';

const AddTaskPage: React.FC = () => {
  const [priority, setPriority] = useState('Medium');
  const [complexity, setComplexity] = useState('Medium');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('');
  const [isSavingTask, setIsSavingTask] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  
  // Sample subjects data (in real app, this would come from a context or API)
  const subjects = [
    { id: '1', title: 'AI Marketing Automation', chapters: ['Introduction to AI Tools', 'Email Automation', 'Social Media AI', 'Customer Segmentation', 'Chatbot Implementation'] },
    { id: '2', title: 'Web Development Basics', chapters: ['HTML & CSS Fundamentals', 'JavaScript Essentials', 'Responsive Design', 'Web APIs', 'Deployment Basics'] },
    { id: '3', title: 'Digital Marketing Strategy', chapters: ['SEO Fundamentals', 'Content Marketing', 'Paid Advertising', 'Analytics & Reporting', 'Conversion Optimization'] },
    { id: '4', title: 'No-Code/Low-Code Tools', chapters: ['Zapier Automation', 'Bubble Development', 'Airtable Workflows', 'Webflow Design', 'Make.com Integration'] },
    { id: '5', title: 'Data Analysis for Marketers', chapters: ['Google Analytics', 'Excel/Sheets Mastery', 'SQL Basics', 'Data Visualization', 'Marketing Metrics'] },
    { id: '6', title: 'AI Tools & Prompting', chapters: ['ChatGPT for Marketing', 'Midjourney Design', 'Copy.ai Writing', 'Claude Analysis', 'Prompt Engineering'] }
  ];
  
  const getChaptersForSubject = (subjectTitle: string) => {
    const subject = subjects.find(s => s.title === subjectTitle);
    return subject ? subject.chapters : [];
  };
  
  // Chat states
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
    { text: "I want to learn about marketing automation with AI tools.", isUser: true },
    { text: "Sure! Can I ask a few questions first? What's your current level of knowledge about marketing automation?", isUser: false },
    { text: "I'm a beginner, but I know basic digital marketing.", isUser: true },
    { text: "Great! What's your main goal for learning this—are you looking to improve your business, get a job, or build a project?", isUser: false },
  ]);
  const [inputMessage, setInputMessage] = useState('');

  // AI response templates
  const aiResponses = [
    "That's a great topic! Let me help you break it down into manageable learning objectives.",
    "I understand. Based on your description, I'd recommend starting with these fundamentals...",
    "Excellent! I'll suggest some resources that match your learning style.",
    "That sounds interesting! Can you tell me more about what specific aspects you'd like to focus on?",
    "Perfect! I'll analyze your task and suggest the best approach for learning this.",
    "Good question! Let me provide you with a structured learning path for this topic.",
  ];

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const newMessages = [...messages, { text: inputMessage, isUser: true }];
    setMessages(newMessages);
    setInputMessage('');

    // Simulate AI response after 1 second
    setTimeout(() => {
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      setMessages([...newMessages, { text: randomResponse, isUser: false }]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const handleSaveTask = async () => {
    setIsSavingTask(true);
    
    // Simulate API call with 2 second delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSavingTask(false);
    setShowSuccessPopup(true);
    
    // Auto-hide success popup after 3 seconds
    setTimeout(() => {
      setShowSuccessPopup(false);
    }, 3000);
  };

  const PriorityButton = ({ level, isActive, onClick }: { level: string; isActive: boolean; onClick: () => void }) => (
    <button 
      onClick={onClick}
      className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
        isActive ? 'bg-primary text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700'
      }`}
    >
      {level}
    </button>
  );

  const ComplexityButton = ({ level, isActive, onClick }: { level: string; isActive: boolean; onClick: () => void }) => (
    <button 
      onClick={onClick}
      className={`flex-1 py-2 px-4 rounded text-sm font-medium transition-colors ${
        isActive ? 'bg-primary text-white shadow-md' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700'
      }`}
    >
      {level}
    </button>
  );

  return (
    <main className="p-4 sm:p-6 lg:p-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Add New Task</h1>
          
          {/* Task Form Section */}
          <div className="bg-white dark:bg-slate-900/70 p-6 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Priority</label>
                <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shadow-inner">
                  <PriorityButton level="Low" isActive={priority === 'Low'} onClick={() => setPriority('Low')} />
                  <PriorityButton level="Medium" isActive={priority === 'Medium'} onClick={() => setPriority('Medium')} />
                  <PriorityButton level="High" isActive={priority === 'High'} onClick={() => setPriority('High')} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300">Complexity</label>
                <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shadow-inner">
                  <ComplexityButton level="Low" isActive={complexity === 'Low'} onClick={() => setComplexity('Low')} />
                  <ComplexityButton level="Medium" isActive={complexity === 'Medium'} onClick={() => setComplexity('Medium')} />
                  <ComplexityButton level="High" isActive={complexity === 'High'} onClick={() => setComplexity('High')} />
                </div>
              </div>
            </div>
            {/* AI Assistance for Priority & Complexity */}
            <div className="mt-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input className="h-5 w-5 rounded border-slate-400 dark:border-slate-600 text-primary focus:ring-primary/50 bg-slate-100 dark:bg-slate-800" type="checkbox"/>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Enable AI priority & complexity detection</span>
              </label>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300" htmlFor="subject">Subject (Optional)</label>
                <select 
                  className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary focus:ring-primary/50 shadow-sm" 
                  id="subject" 
                  value={selectedSubject}
                  onChange={(e) => {
                    setSelectedSubject(e.target.value);
                    setSelectedChapter(''); // Reset chapter when subject changes
                  }}
                >
                  <option value="">Choose a subject...</option>
                  {subjects.map((subject) => (
                    <option key={subject.id} value={subject.title}>
                      {subject.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300" htmlFor="chapter">Chapter (Optional)</label>
                <select 
                  className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:border-primary focus:ring-primary/50 shadow-sm" 
                  id="chapter" 
                  value={selectedChapter}
                  onChange={(e) => setSelectedChapter(e.target.value)}
                  disabled={!selectedSubject}
                >
                  <option value="">Choose a chapter...</option>
                  {selectedSubject && getChaptersForSubject(selectedSubject).map((chapter, index) => (
                    <option key={index} value={chapter}>
                      {chapter}
                    </option>
                  ))}
                </select>
                {!selectedSubject && (
                  <p className="text-xs text-slate-500 mt-2">Select a subject first to choose a chapter</p>
                )}
              </div>
            </div>
          </div>

          {/* Attachments Section */}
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
            {/* AI Assistance for Resource Finder */}
            <div className="mt-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input className="h-5 w-5 rounded border-slate-400 dark:border-slate-600 text-primary focus:ring-primary/50 bg-slate-100 dark:bg-slate-800" type="checkbox"/>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Enable AI resource finder</span>
              </label>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={handleSaveTask}
              disabled={isSavingTask}
              className="w-full sm:w-auto flex-1 py-3 px-6 rounded-lg bg-emerald-500 text-white font-semibold text-base shadow-lg hover:bg-emerald-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isSavingTask ? (
                <>
                  <span className="material-icons-outlined animate-spin">refresh</span>
                  <span>Saving Task...</span>
                </>
              ) : (
                'Save The Task'
              )}
            </button>
          </div>
        </div>
        
        {/* Chat Panel */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-lg border border-slate-200 dark:border-slate-800 flex flex-col h-[600px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex-shrink-0">
            <label className="block text-sm font-medium mb-1 text-slate-600 dark:text-slate-400" htmlFor="task-title">Task Title</label>
            <input 
              className="w-full text-base font-semibold bg-transparent border-none p-0 focus:ring-0 text-slate-900 dark:text-white" 
              id="task-title" 
              type="text" 
              defaultValue="Marketing Automation with AI Tools"
            />
          </div>
          <div className="flex-1 p-4 sm:p-6 space-y-6 overflow-y-auto">
            {messages.map((message, index) => (
              <div key={index} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`p-3 rounded-lg max-w-sm ${
                  message.isUser 
                    ? 'bg-primary text-white rounded-l-lg rounded-br-lg' 
                    : 'bg-slate-100 dark:bg-slate-800 rounded-r-lg rounded-bl-lg'
                }`}>
                  <p className={`text-sm ${message.isUser ? '' : 'text-slate-800 dark:text-slate-200'}`}>
                    {message.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-3 flex-shrink-0">
            <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
              <span className="material-icons-outlined text-lg">check_circle</span>
              <span className="font-medium">Description is good.</span>
            </div>
            <div className="relative">
              <input 
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full rounded-lg pl-4 pr-12 py-3 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:border-primary focus:ring-primary/50 shadow-inner" 
                placeholder="Type your message..." 
                type="text"
              />
              <button 
                onClick={handleSendMessage}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 flex items-center justify-center rounded-md bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!inputMessage.trim()}
              >
                <span className="material-icons-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Popup */}
      {isSavingTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-8 max-w-sm w-full mx-4">
            <div className="flex flex-col items-center gap-4">
              <span className="material-icons-outlined text-6xl text-emerald-500 animate-spin">refresh</span>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Saving Task</h3>
              <p className="text-slate-600 dark:text-slate-400 text-center">Please wait while we save your task...</p>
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
              <p className="text-slate-600 dark:text-slate-400 text-center">Task saved successfully</p>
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
    </main>
  );
};

export default AddTaskPage;