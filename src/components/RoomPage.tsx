import React, { useState } from 'react';
import PostsPage from './PostsPage';
import RoomSubjects from './RoomSubjects';
import RoomChatWorkspaces from './RoomChatWorkspaces';
import RoomFiles from './RoomFiles';
import RoomAIJournal from './RoomAIJournal';
import RoomReviews from './RoomReviews';
import RoomActivities from './RoomActivities';
import TasksListPage from './TasksListPage';

interface RoomPageProps {
  roomId: string;
  roomName: string;
  onBack: () => void;
}

const RoomPage: React.FC<RoomPageProps> = ({ roomId, roomName, onBack }) => {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState<string>('posts');

  const toggleSideMenu = () => {
    setIsSideMenuOpen(!isSideMenuOpen);
  };

  return (
    <div className="h-screen bg-slate-50 dark:bg-slate-900 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-4 flex items-center gap-3">
        <button
          onClick={onBack}
          className="p-2 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          title="Back to Rooms"
        >
          <span className="material-icons-outlined">arrow_back</span>
        </button>
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center">
            <span className="material-icons-outlined text-white text-sm">meeting_room</span>
          </div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {roomName}
          </h1>
        </div>
      </div>

      {/* Main Content Area with Side Menu */}
      <div className="flex-1 flex overflow-hidden">
        {/* Side Menu */}
        <div className="relative h-full">
          {/* Toggle Arrow */}
          <button
            onClick={toggleSideMenu}
            className={`absolute top-4 -right-3 z-10 p-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md transition-all duration-300 ${
              isSideMenuOpen 
                ? 'text-primary' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
            title="Toggle Side Menu"
          >
            <span className={`material-icons-outlined transition-transform duration-300 text-sm ${
              isSideMenuOpen ? 'rotate-180' : ''
            }`}>
              chevron_right
            </span>
          </button>

          <div className={`bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 transition-all duration-300 h-full ${
            isSideMenuOpen ? 'w-80' : 'w-0'
          } overflow-hidden`}>
            <div className="w-80 h-full flex flex-col">
              {/* Side Menu Header */}
              <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex-shrink-0">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Room Settings
                </h2>
              </div>

              {/* Side Menu Content */}
              <div className="flex-1 overflow-y-auto">
                <div className="p-2 space-y-1">
                  {/* Posts */}
                  <button 
                    onClick={() => setActiveMenuItem('posts')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeMenuItem === 'posts'
                        ? 'bg-primary text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="material-icons-outlined text-xl">article</span>
                    <span className="font-medium">Posts</span>
                  </button>

                  {/* Subjects */}
                  <button 
                    onClick={() => setActiveMenuItem('subjects')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeMenuItem === 'subjects'
                        ? 'bg-primary text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="material-icons-outlined text-xl">school</span>
                    <span className="font-medium">Subjects</span>
                  </button>

                  {/* AI Workspaces */}
                  <button 
                    onClick={() => setActiveMenuItem('ai-workspaces')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeMenuItem === 'ai-workspaces'
                        ? 'bg-primary text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="material-icons-outlined text-xl">psychology</span>
                    <span className="font-medium">AI Workspaces</span>
                  </button>

                  {/* Files */}
                  <button 
                    onClick={() => setActiveMenuItem('files')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeMenuItem === 'files'
                        ? 'bg-primary text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="material-icons-outlined text-xl">folder</span>
                    <span className="font-medium">Files</span>
                  </button>

                  {/* Tasks */}
                  <button 
                    onClick={() => setActiveMenuItem('tasks')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeMenuItem === 'tasks'
                        ? 'bg-primary text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="material-icons-outlined text-xl">task</span>
                    <span className="font-medium">Tasks</span>
                  </button>

                  {/* AI Journal */}
                  <button 
                    onClick={() => setActiveMenuItem('ai-journal')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeMenuItem === 'ai-journal'
                        ? 'bg-primary text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="material-icons-outlined text-xl">auto_stories</span>
                    <span className="font-medium">AI Journal</span>
                  </button>

                  {/* Reviews */}
                  <button 
                    onClick={() => setActiveMenuItem('reviews')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeMenuItem === 'reviews'
                        ? 'bg-primary text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="material-icons-outlined text-xl">rate_review</span>
                    <span className="font-medium">Reviews</span>
                  </button>

                  {/* Activities */}
                  <button 
                    onClick={() => setActiveMenuItem('activities')}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-colors ${
                      activeMenuItem === 'activities'
                        ? 'bg-primary text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <span className="material-icons-outlined text-xl">local_activity</span>
                    <span className="font-medium">Activities</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Room Content */}
        <div className="flex-1 overflow-hidden">
          {activeMenuItem === 'posts' && <PostsPage />}
          
          {activeMenuItem === 'subjects' && <RoomSubjects />}
          
          {activeMenuItem === 'ai-workspaces' && <RoomChatWorkspaces />}
          
          {activeMenuItem === 'files' && <RoomFiles />}
          
          {activeMenuItem === 'tasks' && <TasksListPage />}
          
          {activeMenuItem === 'ai-journal' && <RoomAIJournal />}
          
          {activeMenuItem === 'reviews' && <RoomReviews />}
          
          {activeMenuItem === 'activities' && <RoomActivities />}
        </div>
      </div>
    </div>
  );
};

export default RoomPage;