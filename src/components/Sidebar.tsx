import React, { useState } from 'react';
import logo from './flowna final file-01.svg';

interface SidebarProps {
  activeTab: 'tasks' | 'add-tasks' | 'pending-tasks' | 'plan-tasks' | 'plan-roadmap' | 'kanban' | 'tasks-list' | 'timeline' | 'dependency' | 'chat-workspaces' | 'ai-agent' | 'subjects' | 'files' | 'flows' | 'review-sessions' | 'games' | 'charts-insight' | 'ai-consultant' | 'all-rooms' | 'my-rooms' | 'tracking';
  setActiveTab: (tab: 'tasks' | 'add-tasks' | 'pending-tasks' | 'plan-tasks' | 'plan-roadmap' | 'kanban' | 'tasks-list' | 'timeline' | 'dependency' | 'chat-workspaces' | 'ai-agent' | 'subjects' | 'files' | 'flows' | 'review-sessions' | 'games' | 'charts-insight' | 'ai-consultant' | 'all-rooms' | 'my-rooms' | 'tracking') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    tasks: true,
    projects: false,
    analytics: true,
    datacenter: false,
    practice: false,
    insights: false,
    rooms: false,
    tracking: false
  });

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };
  return (
    <aside className="w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden lg:flex flex-col h-screen overflow-hidden">
      <div className="flex items-center justify-center mb-10 p-6 pb-0">
        <img src={logo} alt="Flowna Logo" className="h-12 w-auto" />
      </div>
      
      <nav className="flex flex-col gap-2 flex-1 overflow-y-auto px-6 pb-6">
        {/* Tasks Section */}
        <div className="space-y-1">
          <button
            onClick={() => toggleSection('tasks')}
            className="flex items-center justify-between px-4 py-2.5 rounded text-slate-800 dark:text-slate-200 font-semibold transition-colors w-full text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex items-center gap-3">
              <span className="material-icons-outlined">calendar_today</span>
              <span>Planner</span>
            </div>
            <span className={`material-icons-outlined text-sm transition-transform ${
              expandedSections.tasks ? 'rotate-180' : ''
            }`}>
              expand_more
            </span>
          </button>
          {expandedSections.tasks && (
            <div className="pl-7 space-y-1">
              <button
                onClick={() => setActiveTab('tasks')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                  activeTab === 'tasks' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">task</span>
                <span>Tasks</span>
              </button>
              <button 
                onClick={() => setActiveTab('plan-tasks')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                  activeTab === 'plan-tasks' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">route</span>
                <span>Milestones</span>
              </button>
                <button 
                  onClick={() => setActiveTab('plan-roadmap')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                    activeTab === 'plan-roadmap' 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                <span className="material-icons-outlined text-base">timeline</span>
                <span>Roadmap</span>
                </button>
               
            </div>
          )}
        </div>

        {/* Projects Section */}
        <div className="space-y-1">
          <button
            onClick={() => toggleSection('projects')}
            className="flex items-center justify-between px-4 py-2.5 rounded text-slate-800 dark:text-slate-200 font-semibold transition-colors w-full text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex items-center gap-3">
              <span className="material-icons-outlined">task_alt</span>
              <span>My Tasks</span>
            </div>
            <span className={`material-icons-outlined text-sm transition-transform ${
              expandedSections.projects ? 'rotate-180' : ''
            }`}>
              expand_more
            </span>
          </button>
          {expandedSections.projects && (
            <div className="pl-7 space-y-1">
                 <button 
                  onClick={() => setActiveTab('kanban')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                    activeTab === 'kanban' 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-icons-outlined text-base">view_kanban</span>
                  <span>Kanban Board</span>
                </button>
                <button 
                  onClick={() => setActiveTab('tasks-list')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                    activeTab === 'tasks-list' 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                <span className="material-icons-outlined text-base">format_list_bulleted</span>
                <span>List</span>
                </button>
                <button 
                  onClick={() => setActiveTab('timeline')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                    activeTab === 'timeline' 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                <span className="material-icons-outlined text-base">timeline</span>
                <span>Timeline</span>
                </button>
                <button 
                  onClick={() => setActiveTab('dependency')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                    activeTab === 'dependency' 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                <span className="material-icons-outlined text-base">account_tree</span>
                <span>Dependency</span>
                </button>
            </div>
          )}
        </div>

        {/* Analytics Section */}
        <div className="space-y-1">
          <button
            onClick={() => toggleSection('analytics')}
            className="flex items-center justify-between px-4 py-2.5 rounded text-slate-800 dark:text-slate-200 font-semibold transition-colors w-full text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex items-center gap-3">
              <span className="material-icons-outlined">smart_toy</span>
              <span>AI Engine</span>
            </div>
            <span className={`material-icons-outlined text-sm transition-transform ${
              expandedSections.analytics ? 'rotate-180' : ''
            }`}>
              expand_more
            </span>
          </button>
          {expandedSections.analytics && (
            <div className="pl-7 space-y-1">
                <button 
                  onClick={() => setActiveTab('chat-workspaces')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                    activeTab === 'chat-workspaces' 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-icons-outlined text-base">forum</span>
                  <span>Chat Workspaces</span>
                </button>
                <button 
                  onClick={() => setActiveTab('ai-agent')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                    activeTab === 'ai-agent' 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-icons-outlined text-base">psychology</span>
                  <span>AI Assistant</span>
                </button>
                <button 
                  onClick={() => setActiveTab('flows')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                    activeTab === 'flows' 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-icons-outlined text-base">account_tree</span>
                  <span>My Flows</span>
                </button>
              
            </div>
          )}
        </div>

        {/* My Data Center Section */}
        <div className="space-y-1">
          <button
            onClick={() => toggleSection('datacenter')}
            className="flex items-center justify-between px-4 py-2.5 rounded text-slate-800 dark:text-slate-200 font-semibold transition-colors w-full text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex items-center gap-3">
              <span className="material-icons-outlined">storage</span>
              <span>My Data Center</span>
            </div>
            <span className={`material-icons-outlined text-sm transition-transform ${
              expandedSections.datacenter ? 'rotate-180' : ''
            }`}>
              expand_more
            </span>
          </button>
          {expandedSections.datacenter && (
            <div className="pl-7 space-y-1">
                <button 
                  onClick={() => setActiveTab('subjects')}
                  className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                  activeTab === 'subjects' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="material-icons-outlined text-base">lightbulb</span>
                  <span>My Subjects</span>
                </button>
              <button 
                onClick={() => setActiveTab('files')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                  activeTab === 'files' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">folder</span>
                <span>My Files</span>
              </button>
            </div>
          )}
        </div>

        {/* Practice Section */}
        <div className="space-y-1">
          <button
            onClick={() => toggleSection('practice')}
            className="flex items-center justify-between px-4 py-2.5 rounded text-slate-800 dark:text-slate-200 font-semibold transition-colors w-full text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex items-center gap-3">
              <span className="material-icons-outlined">fitness_center</span>
              <span>Practice</span>
            </div>
            <span className={`material-icons-outlined text-sm transition-transform ${
              expandedSections.practice ? 'rotate-180' : ''
            }`}>
              expand_more
            </span>
          </button>
          {expandedSections.practice && (
            <div className="pl-7 space-y-1">
              <button 
                onClick={() => setActiveTab('review-sessions')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                activeTab === 'review-sessions' 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">schedule</span>
                <span>My Review Sessions</span>
              </button>
              <button 
                onClick={() => setActiveTab('games')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                  activeTab === 'games' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">sports_esports</span>
                <span>My Games</span>
              </button>
            </div>
          )}
        </div>

        {/* Insights Section */}
        <div className="space-y-1">
          <button
            onClick={() => toggleSection('insights')}
            className="flex items-center justify-between px-4 py-2.5 rounded text-slate-800 dark:text-slate-200 font-semibold transition-colors w-full text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex items-center gap-3">
              <span className="material-icons-outlined">insights</span>
              <span>Insights</span>
            </div>
            <span className={`material-icons-outlined text-sm transition-transform ${
              expandedSections.insights ? 'rotate-180' : ''
            }`}>
              expand_more
            </span>
          </button>
          {expandedSections.insights && (
            <div className="pl-7 space-y-1">
              <button 
                onClick={() => setActiveTab('charts-insight')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                activeTab === 'charts-insight' 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">bar_chart</span>
                <span>Charts Insight</span>
              </button>
              <button 
                onClick={() => setActiveTab('ai-consultant')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                  activeTab === 'ai-consultant' 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">support_agent</span>
                <span>AI Consultant</span>
              </button>
            </div>
          )}
        </div>

        {/* Rooms Section */}
        <div className="space-y-1">
          <button
            onClick={() => toggleSection('rooms')}
            className="flex items-center justify-between px-4 py-2.5 rounded text-slate-800 dark:text-slate-200 font-semibold transition-colors w-full text-left hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <div className="flex items-center gap-3">
              <span className="material-icons-outlined">meeting_room</span>
              <span>Rooms</span>
            </div>
            <span className={`material-icons-outlined text-sm transition-transform ${
              expandedSections.rooms ? 'rotate-180' : ''
            }`}>
              expand_more
            </span>
          </button>
          {expandedSections.rooms && (
            <div className="pl-7 space-y-1">
              <button 
                onClick={() => setActiveTab('all-rooms')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                  activeTab === 'all-rooms' 
                    ? 'bg-primary text-white' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">door_sliding</span>
                <span>All Rooms</span>
              </button>
              <button 
                onClick={() => setActiveTab('my-rooms')}
                className={`flex items-center gap-3 px-4 py-2 rounded font-medium text-sm w-full text-left transition-colors ${
                  activeTab === 'my-rooms' 
                    ? 'bg-primary text-white' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="material-icons-outlined text-base">home</span>
                <span>My Rooms</span>
              </button>
            </div>
          )}
        </div>

        {/* Tracking */}
        <button
          onClick={() => setActiveTab('tracking')}
          className={`flex items-center gap-3 px-4 py-2.5 rounded font-semibold transition-colors w-full text-left ${
            activeTab === 'tracking'
              ? 'bg-primary/10 text-primary'
              : 'text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          <span className="material-icons-outlined">query_stats</span>
          <span>Tracking</span>
        </button>
      </nav>
      
      <div className="p-6 pt-0 mt-auto">
        <button className="w-full flex items-center justify-center gap-2 p-3 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
          <span className="material-icons-outlined">logout</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;