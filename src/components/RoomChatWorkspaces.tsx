import React, { useState, useEffect, useRef } from 'react';

interface Thread {
  id: string;
  name: string;
  time: string;
  isActive?: boolean;
  category: string;
}

interface ChatMessage {
  id: string;
  question: string;
  answer: string;
  askedBy: string;
  time: string;
  avatar: string;
  isExpanded?: boolean;
  attachments?: { name: string; size: number; type: string }[];
  tags?: string[];
}

interface ThreadData {
  [threadId: string]: ChatMessage[];
}

interface PromptItem {
  id: string;
  title: string;
  content: string;
  isShared?: boolean;
  sharedBy?: {
    name: string;
    avatar: string;
  };
}

const RoomChatWorkspaces: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [showPromptSection, setShowPromptSection] = useState(false);
  const [selectedModel, setSelectedModel] = useState('ChatGPT 4o');
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [newThreadName, setNewThreadName] = useState('');
  const [workspaces] = useState<string[]>(['general', 'room-discussion', 'collaboration']);
  const [showPromptSettings, setShowPromptSettings] = useState(false);
  const [activePromptTab, setActivePromptTab] = useState<'all' | 'shared'>('all');
  const modelDropdownRef = useRef<HTMLDivElement>(null);
  const promptSettingsRef = useRef<HTMLDivElement>(null);
  const settingsDropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const searchTools = [
    { id: 'web-search', name: 'Search Online', icon: 'search', description: 'Search the web for information' },
    { id: 'room-search', name: 'Search Room Posts', icon: 'forum', description: 'Search through room posts and discussions' },
    { id: 'files-search', name: 'Search Room Files', icon: 'folder_open', description: 'Search through room files and documents' },
    { id: 'academic-search', name: 'Search Scientific Articles', icon: 'school', description: 'Search academic papers and research' },
    { id: 'image-search', name: 'Search Images', icon: 'image_search', description: 'Find relevant images' }
  ];

  const promptLibrary: PromptItem[] = [
    {
      id: '1',
      title: 'Room Discussion Facilitator',
      content: 'Help facilitate productive discussions in this room. Guide conversations, ask clarifying questions, and help reach consensus on topics.'
    },
    {
      id: '2',
      title: 'Project Collaborator',
      content: 'Act as a project team member helping with planning, task breakdown, and progress tracking for room projects.',
      isShared: true,
      sharedBy: { name: 'Room Admin', avatar: '👑' }
    },
    {
      id: '3',
      title: 'Learning Assistant',
      content: 'Help room members learn new concepts, provide explanations, and create study materials relevant to room subjects.'
    },
    {
      id: '4',
      title: 'Meeting Organizer',
      content: 'Assist with organizing room meetings, creating agendas, and summarizing key discussion points.',
      isShared: true,
      sharedBy: { name: 'Sarah Chen', avatar: '👩‍💼' }
    }
  ];

  const aiModels = {
    'Flowna': [
      'Flowna Fast',
      'Flowna Reasoner', 
      'Flowna Simplify',
      'Flowna Agent',
    ],
    'ChatGPT': [
      'ChatGPT 4o',
      'ChatGPT 4o-mini',
      'ChatGPT 4',
      'ChatGPT 4 Turbo'
    ],
    'Other Models': [
      'Claude 3.5 Sonnet',
      'Gemini 1.5 Pro',
      'Llama 3.1 405B'
    ]
  };

  const [threads, setThreads] = useState<Thread[]>([
    { id: 'room-planning', name: 'room-planning', time: '30m ago', isActive: true, category: 'general' },
    { id: 'brainstorming', name: 'brainstorming', time: '1h ago', category: 'general' },
    { id: 'project-tasks', name: 'project-tasks', time: '2h ago', category: 'room-discussion' },
    { id: 'study-help', name: 'study-help', time: '1d ago', category: 'collaboration' },
    { id: 'resource-sharing', name: 'resource-sharing', time: '2d ago', category: 'collaboration' }
  ]);

  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    general: true,
    'room-discussion': false,
    collaboration: false
  });

  const [threadMessages] = useState<ThreadData>({
    'room-planning': [
      {
        id: '1',
        question: 'What should be our main objectives for this room this quarter?',
        answer: 'Based on the room context, I suggest focusing on: 1) Establishing clear communication protocols, 2) Setting up collaborative workflows, 3) Creating shared knowledge bases, and 4) Regular progress check-ins.',
        askedBy: 'You',
        time: '30 minutes ago',
        avatar: '👤',
        isExpanded: false,
        tags: ['planning', 'objectives', 'room-goals', 'collaboration']
      }
    ],
    'brainstorming': [
      {
        id: '2',
        question: 'How can we improve collaboration in this room?',
        answer: 'Consider implementing: structured brainstorming sessions, shared digital whiteboards, regular async updates, and clear role definitions for room members.',
        askedBy: 'Room Member',
        time: '1 hour ago',
        avatar: '👥',
        isExpanded: false,
        tags: ['collaboration', 'brainstorming', 'improvement', 'workflow']
      }
    ],
    'project-tasks': [
      {
        id: '3',
        question: 'What are the priority tasks we should focus on?',
        answer: 'Priority tasks should include: setting up project structure, defining deliverables, assigning responsibilities, and establishing deadlines.',
        askedBy: 'Project Lead',
        time: '2 hours ago',
        avatar: '👨‍💼',
        isExpanded: false,
        tags: ['tasks', 'priorities', 'project-management', 'deadlines']
      }
    ]
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [activeThread, setActiveThread] = useState('room-planning');

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Auto-expand workspaces that contain matching threads
  useEffect(() => {
    if (searchQuery.trim()) {
      const matchingWorkspaces = new Set<string>();
      const searchLower = searchQuery.toLowerCase();
      
      const matchingThreads = threads.filter(thread => {
        if (thread.name.toLowerCase().includes(searchLower)) {
          return true;
        }
        
        const threadMsgs = threadMessages[thread.id] || [];
        return threadMsgs.some(msg => 
          msg.tags?.some(tag => tag.toLowerCase().includes(searchLower))
        );
      });
      
      matchingThreads.forEach(thread => {
        matchingWorkspaces.add(thread.category);
      });

      setExpandedSections(prev => {
        const newExpanded = { ...prev };
        matchingWorkspaces.forEach(workspace => {
          newExpanded[workspace] = true;
        });
        return newExpanded;
      });
    }
  }, [searchQuery, threads, threadMessages]);

  const filteredThreads = threads.filter(thread => {
    const searchLower = searchQuery.toLowerCase();
    
    if (thread.name.toLowerCase().includes(searchLower)) {
      return true;
    }
    
    const threadMsgs = threadMessages[thread.id] || [];
    return threadMsgs.some(msg => 
      msg.tags?.some(tag => tag.toLowerCase().includes(searchLower))
    );
  });

  const getThreadsByCategory = (category: string) => {
    return filteredThreads.filter(thread => thread.category === category);
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} className="bg-yellow-200 dark:bg-yellow-600/30 px-0.5 rounded">
          {part}
        </span>
      ) : part
    );
  };

  const selectThread = (threadId: string) => {
    setActiveThread(threadId);
    setThreads(prev => prev.map(thread => ({
      ...thread,
      isActive: thread.id === threadId
    })));
    setChatMessages(threadMessages[threadId] || []);
  };

  const toggleMessage = (messageId: string) => {
    setChatMessages(prev => prev.map(msg => ({
      ...msg,
      isExpanded: msg.id === messageId ? !msg.isExpanded : msg.isExpanded
    })));
  };

  const handleSendMessage = () => {
    if (newMessage.trim() || attachedFiles.length > 0) {
      const attachments = attachedFiles.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type
      }));
      
      let answerText = 'This is a room-specific AI response tailored to your room context and objectives';
      if (selectedTools.length > 0) {
        const toolNames = selectedTools.map(toolId => 
          searchTools.find(t => t.id === toolId)?.name || toolId
        ).join(', ');
        answerText += ` using: ${toolNames}`;
      }
      answerText += '.';
      
      const questionText = newMessage || `Attached ${attachedFiles.length} file(s)`;
      const newMsg: ChatMessage = {
        id: Date.now().toString(),
        question: questionText,
        answer: answerText,
        askedBy: 'You',
        time: 'Just now',
        avatar: '👤',
        isExpanded: false,
        attachments: attachments.length > 0 ? attachments : undefined,
        tags: generateTags(questionText)
      };
      setChatMessages(prev => [...prev, newMsg]);
      setNewMessage('');
      setAttachedFiles([]);
    }
  };

  const handleFileAttachment = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setAttachedFiles(prev => [...prev, ...Array.from(files)]);
    }
  };



  const toggleTool = (toolId: string) => {
    setSelectedTools(prev => 
      prev.includes(toolId) 
        ? prev.filter(id => id !== toolId)
        : [...prev, toolId]
    );
  };

  const handleCreateThread = (category: string) => {
    if (newThreadName.trim()) {
      const timestamp = Date.now();
      const newThread: Thread = {
        id: `${category}-${newThreadName.toLowerCase().replace(/\s+/g, '-')}-${timestamp}`,
        name: newThreadName,
        time: 'Just now',
        isActive: false,
        category: category
      };
      setThreads(prev => [newThread, ...prev]);
      setNewThreadName('');
    }
  };

  const handleThreadInputKeyPress = (e: React.KeyboardEvent, category: string) => {
    if (e.key === 'Enter') {
      handleCreateThread(category);
    }
  };

  const selectPrompt = (prompt: PromptItem) => {
    setCustomPrompt(prompt.content);
    setShowPromptSettings(false);
  };

  const getAllPrompts = () => promptLibrary;
  const getSharedPrompts = () => promptLibrary.filter(prompt => prompt.isShared);

  const generateTags = (message: string): string[] => {
    const words = message.toLowerCase().split(/\s+/);
    const tagKeywords = [
      'room', 'collaboration', 'discussion', 'planning', 'project',
      'team', 'meeting', 'brainstorming', 'workflow', 'objectives',
      'tasks', 'deadlines', 'resources', 'sharing', 'study', 'help'
    ];
    
    const tags: string[] = [];
    
    words.forEach(word => {
      const cleanWord = word.replace(/[^\w]/g, '');
      if (tagKeywords.includes(cleanWord) && !tags.includes(cleanWord)) {
        tags.push(cleanWord);
      }
    });
    
    if (message.includes('?')) {
      if (message.toLowerCase().includes('how')) tags.push('how-to');
      if (message.toLowerCase().includes('what')) tags.push('information');
      if (message.toLowerCase().includes('when')) tags.push('schedule');
    }
    
    const currentThread = threads.find(t => t.id === activeThread);
    if (currentThread && !tags.includes(currentThread.category)) {
      tags.push(currentThread.category);
    }
    
    return tags.slice(0, 5);
  };

  // Initialize messages for the default active thread
  React.useEffect(() => {
    setChatMessages(threadMessages[activeThread] || []);
  }, [threadMessages, activeThread]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modelDropdownRef.current && !modelDropdownRef.current.contains(event.target as Node)) {
        setShowModelDropdown(false);
      }
      if (settingsDropdownRef.current && !settingsDropdownRef.current.contains(event.target as Node)) {
        setShowSettingsDropdown(false);
      }
      if (promptSettingsRef.current && !promptSettingsRef.current.contains(event.target as Node)) {
        setShowPromptSettings(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex h-full overflow-hidden bg-slate-50 dark:bg-slate-900">
      {/* Left Sidebar */}
      <div className="w-80 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Room AI Workspaces</h2>
          <div className="relative">
            <span className="material-icons-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">
              search
            </span>
            <input
              type="text"
              placeholder="Search threads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto">
          {workspaces.map((workspace) => (
            <div key={workspace} className="p-2">
              <button
                onClick={() => toggleSection(workspace)}
                className="flex items-center gap-2 w-full p-2 text-left text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors"
              >
                <span className="material-icons-outlined text-sm">
                  {expandedSections[workspace] ? 'expand_more' : 'chevron_right'}
                </span>
                <span className="material-icons-outlined text-sm">
                  {workspace === 'general' ? 'chat' : 
                   workspace === 'room-discussion' ? 'forum' : 
                   'groups'}
                </span>
                <span className="capitalize">{workspace.replace('-', ' ')}</span>
              </button>
              
              {expandedSections[workspace] && (
                <div className="ml-6 mt-1 space-y-1">
                  {getThreadsByCategory(workspace).map((thread) => (
                    <div
                      key={thread.id}
                      onClick={() => selectThread(thread.id)}
                      className={`flex items-center gap-2 p-2 rounded text-sm cursor-pointer transition-colors ${
                        thread.isActive
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <span className="text-xs">#</span>
                      <span className="flex-1 truncate">{highlightMatch(thread.name, searchQuery)}</span>
                      <span className="text-xs text-slate-400">{thread.time}</span>
                    </div>
                  ))}
                  
                  {/* New Thread Input */}
                  <div className="flex items-center gap-2 p-2">
                    <span className="text-xs text-slate-400">#</span>
                    <input
                      type="text"
                      placeholder="Add new thread..."
                      value={newThreadName}
                      onChange={(e) => setNewThreadName(e.target.value)}
                      onKeyPress={(e) => handleThreadInputKeyPress(e, workspace)}
                      className="flex-1 bg-transparent text-sm text-slate-600 dark:text-slate-400 placeholder-slate-400 focus:outline-none border-0"
                    />
                    <button
                      onClick={() => handleCreateThread(workspace)}
                      disabled={!newThreadName.trim()}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="material-icons-outlined text-xs text-slate-500 dark:text-slate-400">add</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4">
          <h1 className="text-xl font-semibold text-slate-800 dark:text-white">
            # {threads.find(t => t.isActive)?.name || 'room-planning'}
          </h1>
        </div>

        {/* Custom Prompt Section */}
        <div className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <div className="p-4 pb-2">
            <button
              onClick={() => setShowPromptSection(!showPromptSection)}
              className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100 transition-colors"
            >
              <span className={`material-icons-outlined text-lg transition-transform ${
                showPromptSection ? 'rotate-180' : ''
              }`}>
                expand_more
              </span>
              <span>Room Context Prompt</span>
            </button>
          </div>
          
          {showPromptSection && (
            <div className="px-4 pb-4">
              <div className="space-y-3">
                <textarea
                  placeholder="Set context for room-specific AI assistance..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-vertical"
                />
                <div className="flex items-center gap-3">
                  <button className="px-4 py-2 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium transition-colors border border-slate-200 dark:border-slate-600">
                    Save for Room
                  </button>
                  <div className="relative" ref={promptSettingsRef}>
                    <button 
                      onClick={() => setShowPromptSettings(!showPromptSettings)}
                      className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    >
                      <span className="material-icons-outlined text-slate-500 dark:text-slate-400">settings</span>
                    </button>
                    
                    {/* Prompt Library */}
                    {showPromptSettings && (
                      <div className="absolute top-full right-0 mt-2 w-96 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg z-50">
                        <div className="p-4">
                          <div className="flex mb-4 bg-slate-100 dark:bg-slate-600 rounded-lg p-1">
                            <button
                              onClick={() => setActivePromptTab('all')}
                              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                                activePromptTab === 'all'
                                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              All
                            </button>
                            <button
                              onClick={() => setActivePromptTab('shared')}
                              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                                activePromptTab === 'shared'
                                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              Shared
                            </button>
                          </div>
                          
                          <div className="max-h-64 overflow-y-auto space-y-2">
                            {(activePromptTab === 'all' ? getAllPrompts() : getSharedPrompts()).map((prompt) => (
                              <div
                                key={prompt.id}
                                onClick={() => selectPrompt(prompt)}
                                className="p-3 border border-slate-200 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-600 cursor-pointer transition-colors"
                              >
                                <h4 className="font-medium text-slate-900 dark:text-white text-sm mb-1">{prompt.title}</h4>
                                {prompt.isShared && prompt.sharedBy && (
                                  <div className="flex items-center gap-2 mb-2">
                                    <span className="text-sm">{prompt.sharedBy.avatar}</span>
                                    <span className="text-xs text-slate-600 dark:text-slate-400">Shared by {prompt.sharedBy.name}</span>
                                  </div>
                                )}
                                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{prompt.content}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white dark:bg-slate-900">
          {chatMessages.map((message) => (
            <div key={message.id} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-sm p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm">
                  {message.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-900 dark:text-white">{message.askedBy}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{message.time}</span>
                    </div>
                    <button
                      onClick={() => toggleMessage(message.id)}
                      className="text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                    >
                      <span className="material-icons-outlined text-sm">
                        {message.isExpanded ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-700 rounded-lg p-3 mb-3">
                    <p className="text-slate-800 dark:text-slate-200 text-sm">{message.question}</p>
                    
                    {/* Tags */}
                    {message.tags && message.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                          >
                            <span className="material-icons-outlined text-xs mr-1">tag</span>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {message.isExpanded && (
                    <div className="bg-primary/5 dark:bg-primary/10 rounded-lg p-3 border-l-4 border-primary">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-icons-outlined text-primary text-sm">psychology</span>
                        <span className="text-sm font-medium text-primary">Room AI Assistant</span>
                      </div>
                      <p className="text-slate-800 dark:text-slate-200 text-sm">{message.answer}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 p-4">
          <div className="flex items-center gap-3">
            <div className="relative" ref={modelDropdownRef}>
              <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm border border-primary/20">
                <span className="material-icons-outlined text-sm">psychology</span>
                <span>{selectedModel}</span>
                <button 
                  onClick={() => setShowModelDropdown(!showModelDropdown)}
                  className="hover:bg-primary/20 rounded p-1 transition-colors"
                >
                  <span className={`material-icons-outlined text-sm transition-transform ${showModelDropdown ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
              </div>
              
              {/* AI Models Dropdown */}
              {showModelDropdown && (
                <div className="absolute bottom-full left-0 mb-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg z-50 min-w-64">
                  <div className="max-h-96 overflow-y-auto">
                    {Object.entries(aiModels).map(([category, models]) => (
                      <div key={category} className="py-2">
                        <div className="px-4 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-600">
                          {category}
                        </div>
                        {models.map((model) => (
                          <button
                            key={model}
                            onClick={() => {
                              setSelectedModel(model);
                              setShowModelDropdown(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors ${
                              selectedModel === model ? 'bg-primary/10 text-primary font-medium' : 'text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {model}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <button 
              onClick={handleFileAttachment}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <span className="material-icons-outlined text-slate-500 dark:text-slate-400">attach_file</span>
            </button>
            
            <div className="relative" ref={settingsDropdownRef}>
              <button
                onClick={() => setShowSettingsDropdown(!showSettingsDropdown)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              >
                <span className="material-icons-outlined text-slate-500 dark:text-slate-400">more_vert</span>
              </button>
              
              {/* Search Tools Dropdown */}
              {showSettingsDropdown && (
                <div className="absolute bottom-full left-0 mb-2 w-72 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg z-50">
                  <div className="p-2">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2 px-2">Room Tools</div>
                    {searchTools.map((tool) => (
                      <label
                        key={tool.id}
                        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-600 cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={selectedTools.includes(tool.id)}
                          onChange={() => toggleTool(tool.id)}
                          className="rounded border-slate-300 dark:border-slate-500 text-primary focus:ring-primary"
                        />
                        <span className="material-icons-outlined text-slate-600 dark:text-slate-400 text-sm">{tool.icon}</span>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-slate-700 dark:text-slate-300">{tool.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{tool.description}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
            
            <div className="flex-1 relative">
              {/* Selected Tools Display */}
              {selectedTools.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-2">
                  {selectedTools.map((toolId) => {
                    const tool = searchTools.find(t => t.id === toolId);
                    return tool ? (
                      <div
                        key={toolId}
                        className="flex items-center gap-2 px-2 py-1 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700 rounded-lg text-xs"
                      >
                        <span className="material-icons-outlined text-green-600 dark:text-green-400 text-sm">{tool.icon}</span>
                        <span className="text-green-800 dark:text-green-300">{tool.name}</span>
                        <button
                          onClick={() => toggleTool(toolId)}
                          className="text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-200 transition-colors"
                        >
                          <span className="material-icons-outlined text-sm">close</span>
                        </button>
                      </div>
                    ) : null;
                  })}
                </div>
              )}
              
              <input
                type="text"
                placeholder="Ask about room topics..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
            </div>
            
            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim() && attachedFiles.length === 0}
              className="p-2 bg-primary hover:bg-primary/90 disabled:bg-slate-300 dark:disabled:bg-slate-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              <span className="material-icons-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomChatWorkspaces;