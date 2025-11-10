import { useState } from 'react'
import Sidebar from './components/Sidebar'
import TasksPage from './components/TasksPage'
import AddTaskPage from './components/AddTaskPage'
import PendingTasksPage from './components/PendingTasksPage'
import PlanTasksPage from './components/PlanTasksPage'
import PlanRoadmapPage from './components/PlanRoadmapPage'
import KanbanView from './components/KanbanView'
import TasksListPage from './components/TasksListPage'
import TimelineView from './components/TimelineView'
import DependencyView from './components/DependencyView'
import ChatWorkspaces from './components/ChatWorkspaces';
import AIAgent from './components/AIAgent';
import Subjects from './components/Subjects';
import Files from './components/Files';
import FlowEditor from './components/FlowEditor';
import ReviewSessionsPage from './components/ReviewSessionsPage';
import GamesPage from './components/GamesPage';
import InsightsPage from './components/InsightsPage';
import AIConsultantPage from './components/AIConsultantPage';
import AllRoomsPage from './components/AllRoomsPage';
import MyRoomsPage from './components/MyRoomsPage';
import TrackingPage from './components/TrackingPage';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState<'tasks' | 'add-tasks' | 'pending-tasks' | 'plan-tasks' | 'plan-roadmap' | 'kanban' | 'tasks-list' | 'timeline' | 'dependency' | 'chat-workspaces' | 'ai-agent' | 'subjects' | 'files' | 'flows' | 'review-sessions' | 'games' | 'charts-insight' | 'ai-consultant' | 'all-rooms' | 'my-rooms' | 'tracking'>('tasks')
  
  return (
    <div className="h-screen bg-gray-50 dark:bg-slate-900 flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        {activeTab === 'tasks' && <TasksPage />}
        {activeTab === 'add-tasks' && <AddTaskPage />}
        {activeTab === 'pending-tasks' && <PendingTasksPage />}
        {activeTab === 'plan-tasks' && <PlanTasksPage />}
        {activeTab === 'plan-roadmap' && <PlanRoadmapPage />}
        {activeTab === 'kanban' && <KanbanView />}
        {activeTab === 'tasks-list' && <TasksListPage />}
        {activeTab === 'timeline' && <TimelineView />}
        {activeTab === 'dependency' && <DependencyView />}
        {activeTab === 'chat-workspaces' && <ChatWorkspaces />}
        {activeTab === 'ai-agent' && <AIAgent />}
        {activeTab === 'subjects' && <Subjects />}
        {activeTab === 'files' && <Files />}
        {activeTab === 'flows' && <FlowEditor />}
        {activeTab === 'review-sessions' && <ReviewSessionsPage />}
        {activeTab === 'games' && <GamesPage />}
        {activeTab === 'charts-insight' && <InsightsPage />}
        {activeTab === 'ai-consultant' && <AIConsultantPage />}
        {activeTab === 'all-rooms' && <AllRoomsPage />}
        {activeTab === 'my-rooms' && <MyRoomsPage />}
        {activeTab === 'tracking' && <TrackingPage />}
      </div>
    </div>
  )
}

export default App
