import React, { useState } from 'react';
import { ReviewContent } from './ReviewContent';

interface Chapter {
  id: string;
  title: string;
  topics: string[];
}

interface Subject {
  id: string;
  title: string;
  chapters: Chapter[];
}

  interface NewSessionData {
    planningType: 'ai' | 'custom';
    title: string;
    selectedSubject: Subject | null;
    selectedChapters: Chapter[];
    selectedTopics: string[];
    level: string;
    reviewStyle: string;
    reviewSpeed: string;
    scheduledTime: string;
    duration: number;
    notes: string;
  }interface ReviewSession {
  id: string;
  title: string;
  subject: string;
  scheduledTime: Date;
  duration: number; // in minutes
  status: 'missed' | 'coming-soon' | 'completed';
  topics: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  results?: SessionResults;
}

interface SessionResults {
  score: number; // percentage
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  topicBreakdown: {
    easy: number;
    medium: number;
    hard: number;
  };
  timeSpent: number; // in minutes
  completedAt: Date;
}

const ReviewSessionsPage: React.FC = () => {
  const [activeSessionTab, setActiveSessionTab] = useState<'all' | 'missed' | 'coming-soon' | 'completed'>('all');
  const [showNewSessionModal, setShowNewSessionModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showReviewContent, setShowReviewContent] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showStatsModal, setShowStatsModal] = useState(false);
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');
  const [rescheduleData, setRescheduleData] = useState({
    date: '',
    time: '',
    notes: ''
  });
  const [newSessionData, setNewSessionData] = useState<NewSessionData>({
    planningType: 'ai',
    title: '',
    selectedSubject: null,
    selectedChapters: [],
    selectedTopics: [],
    level: 'beginner',
    reviewStyle: '',
    reviewSpeed: 'basics',
    scheduledTime: '',
    duration: 30,
    notes: ''
  });

  // Sample subjects data (similar to your Subjects component)
  const subjects: Subject[] = [
    {
      id: '1',
      title: 'AI-Powered Content Marketing',
      chapters: [
        { id: '1-1', title: 'Introduction to AI in Marketing', topics: ['What is AI', 'AI Use Cases', 'Marketing Transformation'] },
        { id: '1-2', title: 'AI Tools & Platforms', topics: ['ChatGPT', 'Copy.ai', 'Jasper AI'] },
        { id: '1-3', title: 'Prompt Engineering', topics: ['Effective Prompts', 'Content Generation', 'AI Best Practices'] }
      ]
    },
    {
      id: '2',
      title: 'Machine Learning for Customer Analytics',
      chapters: [
        { id: '2-1', title: 'ML Fundamentals', topics: ['Supervised Learning', 'Unsupervised Learning', 'Neural Networks'] },
        { id: '2-2', title: 'Customer Segmentation', topics: ['Clustering Algorithms', 'Behavior Analysis', 'Persona Building'] },
        { id: '2-3', title: 'Predictive Analytics', topics: ['Churn Prediction', 'Lifetime Value', 'Purchase Propensity'] }
      ]
    },
    {
      id: '3',
      title: 'Social Media Marketing Strategy',
      chapters: [
        { id: '3-1', title: 'Platform Strategy', topics: ['LinkedIn', 'Instagram', 'TikTok', 'Facebook'] },
        { id: '3-2', title: 'Content Planning', topics: ['Content Calendar', 'Engagement Tactics', 'Viral Strategies'] },
        { id: '3-3', title: 'Analytics & Optimization', topics: ['Metrics', 'A/B Testing', 'ROI Tracking'] }
      ]
    },
    {
      id: '4',
      title: 'Email Marketing & Automation',
      chapters: [
        { id: '4-1', title: 'Email Fundamentals', topics: ['Campaign Types', 'List Building', 'Deliverability'] },
        { id: '4-2', title: 'Marketing Automation', topics: ['Workflows', 'Triggers', 'Lead Nurturing'] },
        { id: '4-3', title: 'Personalization', topics: ['Dynamic Content', 'Segmentation', 'AI Optimization'] }
      ]
    },
    {
      id: '5',
      title: 'SEO & Digital Marketing Fundamentals',
      chapters: [
        { id: '5-1', title: 'SEO Basics', topics: ['Keyword Research', 'On-Page SEO', 'Link Building'] },
        { id: '5-2', title: 'Content Marketing', topics: ['Blog Strategy', 'Content Distribution', 'SEO Writing'] },
        { id: '5-3', title: 'Analytics', topics: ['Google Analytics', 'Search Console', 'Conversion Tracking'] }
      ]
    }
  ];

  // Sample review sessions data - using state to allow updates
  const [reviewSessions, setReviewSessions] = useState<ReviewSession[]>([
    {
      id: '1',
      title: 'AI Content Generation Workshop',
      subject: 'AI-Powered Content Marketing',
      scheduledTime: new Date('2025-11-02T10:00:00'),
      duration: 30,
      status: 'coming-soon',
      topics: ['ChatGPT for Content', 'AI Writing Tools', 'Prompt Engineering'],
      difficulty: 'medium'
    },
    {
      id: '2',
      title: 'Customer Segmentation Model Review',
      subject: 'Machine Learning for Customer Analytics',
      scheduledTime: new Date('2025-11-01T14:00:00'),
      duration: 45,
      status: 'missed',
      topics: ['ML Algorithms', 'Customer Data Analysis', 'Segmentation Strategies'],
      difficulty: 'hard'
    },
    {
      id: '3',
      title: 'Social Media Strategy Practice',
      subject: 'Social Media Marketing Strategy',
      scheduledTime: new Date('2025-10-31T16:00:00'),
      duration: 25,
      status: 'completed',
      topics: ['Platform Selection', 'Content Calendar', 'Engagement Metrics'],
      difficulty: 'medium',
      results: {
        score: 85,
        totalQuestions: 20,
        correctAnswers: 17,
        wrongAnswers: 3,
        topicBreakdown: { easy: 8, medium: 10, hard: 2 },
        timeSpent: 22,
        completedAt: new Date('2025-10-31T16:22:00')
      }
    },
    {
      id: '4',
      title: 'Email Automation Fundamentals',
      subject: 'Email Marketing & Automation',
      scheduledTime: new Date('2025-11-03T11:00:00'),
      duration: 20,
      status: 'coming-soon',
      topics: ['Email Workflows', 'A/B Testing', 'Personalization'],
      difficulty: 'easy'
    },
    {
      id: '5',
      title: 'SEO & Analytics Deep Dive',
      subject: 'SEO & Digital Marketing Fundamentals',
      scheduledTime: new Date('2025-10-30T09:00:00'),
      duration: 35,
      status: 'completed',
      topics: ['Keyword Research', 'Google Analytics', 'Conversion Tracking'],
      difficulty: 'hard',
      results: {
        score: 92,
        totalQuestions: 25,
        correctAnswers: 23,
        wrongAnswers: 2,
        topicBreakdown: { easy: 5, medium: 12, hard: 8 },
        timeSpent: 33,
        completedAt: new Date('2025-10-30T09:33:00')
      }
    },
    {
      id: '6',
      title: 'AI Chatbot Implementation',
      subject: 'AI Marketing Tools',
      scheduledTime: new Date('2025-10-29T15:00:00'),
      duration: 40,
      status: 'missed',
      topics: ['Chatbot Setup', 'Lead Qualification', 'Conversational AI'],
      difficulty: 'medium'
    }
  ]);

  const filterSessionsByStatus = (sessions: ReviewSession[], status: string) => {
    if (status === 'all') return sessions;
    return sessions.filter(session => session.status === status);
  };

  const filteredSessions = filterSessionsByStatus(reviewSessions, activeSessionTab);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'coming-soon': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400';
      case 'missed': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400';
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'hard': return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getTabCount = (status: string) => {
    return filterSessionsByStatus(reviewSessions, status).length;
  };

  // Show ReviewContent if user clicked "Start Review"
    if (showReviewContent) {
      const selectedSession = reviewSessions.find(s => s.id === selectedSessionId);
      const ReviewContentAny = ReviewContent as unknown as React.ComponentType<{ session?: ReviewSession | undefined; onBack: () => void }>;
      return (
        <ReviewContentAny
          session={selectedSession}
          onBack={() => {
            setShowReviewContent(false);
            setSelectedSessionId('');
          }}
        />
      );
    }

  return (
    <div className="h-screen overflow-auto bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto p-6 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Review Sessions</h1>
            <p className="text-gray-600 dark:text-gray-400">Manage and track your learning review sessions</p>
          </div>
          <button
            onClick={() => setShowNewSessionModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            <span className="material-icons-outlined">add</span>
            New Review Session
          </button>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              {[
                { id: 'all', label: 'All', count: getTabCount('all') },
                { id: 'missed', label: 'Missed', count: getTabCount('missed') },
                { id: 'coming-soon', label: 'Coming Soon', count: getTabCount('coming-soon') },
                { id: 'completed', label: 'Completed', count: getTabCount('completed') }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveSessionTab(tab.id as any)}
                  className={`flex items-center gap-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeSessionTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                  <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Sessions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSessions.map((session) => (
            <div
              key={session.id}
              className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow flex flex-col h-full min-h-[280px]"
            >
              {/* Content Container */}
              <div className="flex-1">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {session.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {session.subject}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(session.status)}`}>
                    {session.status.replace('-', ' ')}
                  </span>
                </div>

                {/* Schedule Info */}
                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <span className="material-icons-outlined text-base">schedule</span>
                    <span>{formatDate(session.scheduledTime)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-icons-outlined text-base">timer</span>
                    <span>{session.duration}m</span>
                  </div>
                </div>

                {/* Topics */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Topics:</h4>
                  <div className="flex flex-wrap gap-1">
                    {session.topics.map((topic, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer - Always at bottom */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(session.difficulty)}`}>
                  {session.difficulty}
                </span>
                <div className="flex items-center gap-2 min-w-[120px] justify-end">
                  {session.status === 'coming-soon' && (
                    <button 
                      onClick={() => {
                        setSelectedSessionId(session.id);
                        setShowReviewContent(true);
                      }}
                      className="text-primary hover:text-primary/80 text-sm font-medium whitespace-nowrap"
                    >
                      Start Review
                    </button>
                  )}
                  {session.status === 'missed' && (
                    <button 
                      onClick={() => {
                        setSelectedSessionId(session.id);
                        setShowRescheduleModal(true);
                      }}
                      className="text-orange-600 hover:text-orange-500 text-sm font-medium whitespace-nowrap"
                    >
                      Reschedule
                    </button>
                  )}
                  {session.status === 'completed' && (
                    <button 
                      onClick={() => {
                        setSelectedSessionId(session.id);
                        setShowStatsModal(true);
                      }}
                      className="text-green-600 hover:text-green-500 text-sm font-medium whitespace-nowrap"
                    >
                      View Results
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredSessions.length === 0 && (
          <div className="text-center py-12">
            <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
              <span className="material-icons-outlined text-6xl">event_busy</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              No sessions found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {activeSessionTab === 'all' 
                ? 'No review sessions scheduled yet.' 
                : `No ${activeSessionTab.replace('-', ' ')} sessions found.`}
            </p>
          </div>
        )}

        {/* New Review Session Modal */}
        {showNewSessionModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">New Review Session</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Step {currentStep} of 3</p>
                </div>
                <button
                  onClick={() => {
                    setShowNewSessionModal(false);
                    setCurrentStep(1);
                    setNewSessionData({
                      planningType: 'ai',
                      title: '',
                      selectedSubject: null,
                      selectedChapters: [],
                      selectedTopics: [],
                      level: 'beginner',
                      reviewStyle: '',
                      reviewSpeed: 'basics',
                      scheduledTime: '',
                      duration: 30,
                      notes: ''
                    });
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <span className="material-icons-outlined">close</span>
                </button>
              </div>

              {/* Progress Bar */}
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                    }`}>
                      1
                    </div>
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Planning</span>
                  </div>
                  <div className={`flex-1 h-1 ${currentStep > 1 ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                    }`}>
                      2
                    </div>
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Content</span>
                  </div>
                  <div className={`flex-1 h-1 ${currentStep > 2 ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'}`}></div>
                  <div className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      currentStep >= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600 dark:bg-gray-700'
                    }`}>
                      3
                    </div>
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Schedule</span>
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                {/* Step 1: Planning Type */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Choose Planning Method</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <button
                          onClick={() => setNewSessionData(prev => ({ ...prev, planningType: 'ai' }))}
                          className={`p-6 rounded-lg border-2 transition-all ${
                            newSessionData.planningType === 'ai'
                              ? 'border-primary bg-primary/5'
                              : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center justify-center mb-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
                              <span className="material-icons-outlined text-white">psychology</span>
                            </div>
                          </div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">AI Planned</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Let AI create an optimized review session based on your learning patterns and progress
                          </p>
                        </button>
                        
                        <button
                          onClick={() => setNewSessionData(prev => ({ ...prev, planningType: 'custom' }))}
                          className={`p-6 rounded-lg border-2 transition-all ${
                            newSessionData.planningType === 'custom'
                              ? 'border-primary bg-primary/5'
                              : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                          }`}
                        >
                          <div className="flex items-center justify-center mb-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                              <span className="material-icons-outlined text-white">tune</span>
                            </div>
                          </div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Custom Planned</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Manually select subjects, chapters, and topics for a personalized review session
                          </p>
                        </button>
                      </div>
                    </div>

                    {newSessionData.planningType && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Session Title (optional)
                        </label>
                        <input
                          type="text"
                          value={newSessionData.title}
                          onChange={(e) => setNewSessionData(prev => ({ ...prev, title: e.target.value }))}
                          placeholder="e.g., JavaScript Fundamentals Review"
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-slate-700 dark:text-white"
                        />
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Subject, Chapter, Topic Selection */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Select Content</h3>
                    
                    {/* Subject Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Choose Subject *
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {subjects.map((subject) => (
                          <button
                            key={subject.id}
                            onClick={() => setNewSessionData(prev => ({ 
                              ...prev, 
                              selectedSubject: subject,
                              selectedChapters: [],
                              selectedTopics: []
                            }))}
                            className={`p-4 text-left rounded-lg border transition-all ${
                              newSessionData.selectedSubject?.id === subject.id
                                ? 'border-primary bg-primary/5'
                                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center">
                                <span className="material-icons-outlined text-gray-600 dark:text-gray-400 text-sm">folder</span>
                              </div>
                              <div>
                                <h4 className="font-medium text-gray-900 dark:text-white">{subject.title}</h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">{subject.chapters.length} chapters</p>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Chapter Selection */}
                    {newSessionData.selectedSubject && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                          Choose Chapters (optional - select all or specific chapters)
                        </label>
                        <div className="space-y-2 max-h-80 overflow-y-auto">
                          {newSessionData.selectedSubject.chapters.map((chapter) => (
                            <div key={chapter.id} className="border border-gray-200 dark:border-gray-600 rounded-lg">
                              <button
                                onClick={() => {
                                  const isSelected = newSessionData.selectedChapters.some(c => c.id === chapter.id);
                                  if (isSelected) {
                                    setNewSessionData(prev => ({
                                      ...prev,
                                      selectedChapters: prev.selectedChapters.filter(c => c.id !== chapter.id),
                                      selectedTopics: prev.selectedTopics.filter(t => !chapter.topics.includes(t))
                                    }));
                                  } else {
                                    setNewSessionData(prev => ({
                                      ...prev,
                                      selectedChapters: [...prev.selectedChapters, chapter]
                                    }));
                                  }
                                }}
                                className={`w-full p-3 text-left rounded-lg transition-all ${
                                  newSessionData.selectedChapters.some(c => c.id === chapter.id)
                                    ? 'bg-primary/10 border-primary'
                                    : 'hover:bg-gray-50 dark:hover:bg-slate-700'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-3">
                                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                                      newSessionData.selectedChapters.some(c => c.id === chapter.id)
                                        ? 'border-primary bg-primary'
                                        : 'border-gray-300 dark:border-gray-600'
                                    }`}>
                                      {newSessionData.selectedChapters.some(c => c.id === chapter.id) && (
                                        <span className="material-icons-outlined text-white text-xs">check</span>
                                      )}
                                    </div>
                                    <div>
                                      <h4 className="font-medium text-gray-900 dark:text-white">{chapter.title}</h4>
                                      <p className="text-xs text-gray-500 dark:text-gray-400">{chapter.topics.length} topics</p>
                                    </div>
                                  </div>
                                </div>
                              </button>
                              
                              {/* Topic Selection for this chapter */}
                              {newSessionData.selectedChapters.some(c => c.id === chapter.id) && (
                                <div className="p-3 border-t border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-slate-700">
                                  <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">Select specific topics:</p>
                                  <div className="flex flex-wrap gap-2">
                                    {chapter.topics.map((topic) => (
                                      <button
                                        key={topic}
                                        onClick={() => {
                                          const isSelected = newSessionData.selectedTopics.includes(topic);
                                          if (isSelected) {
                                            setNewSessionData(prev => ({
                                              ...prev,
                                              selectedTopics: prev.selectedTopics.filter(t => t !== topic)
                                            }));
                                          } else {
                                            setNewSessionData(prev => ({
                                              ...prev,
                                              selectedTopics: [...prev.selectedTopics, topic]
                                            }));
                                          }
                                        }}
                                        className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                                          newSessionData.selectedTopics.includes(topic)
                                            ? 'bg-primary text-white'
                                            : 'bg-white dark:bg-slate-600 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-500 hover:border-primary'
                                        }`}
                                      >
                                        {topic}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                )}

                {/* Step 3: Settings */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Review Settings</h3>
                    
                    {/* 1. Choose The Level */}
                    <div>
                      <h4 className="text-md font-medium text-gray-900 dark:text-white mb-3">
                        Choose The Level – How deep do you want to go?
                      </h4>
                      <div className="space-y-3">
                        {[
                          { value: 'beginner', title: 'Beginner', desc: 'Start with the basics and build a strong foundation.' },
                          { value: 'intermediate', title: 'Intermediate', desc: 'Go deeper and strengthen specific skills.' },
                          { value: 'expert', title: 'Expert', desc: 'Master the topic and apply it like a pro.' }
                        ].map((level) => (
                          <label
                            key={level.value}
                            className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                              newSessionData.level === level.value
                                ? 'border-primary bg-primary/5 dark:bg-primary/10'
                                : 'border-gray-300 dark:border-gray-600 hover:border-primary/50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="level"
                              value={level.value}
                              checked={newSessionData.level === level.value}
                              onChange={(e) => setNewSessionData(prev => ({ ...prev, level: e.target.value }))}
                              className="sr-only"
                            />
                            <div className="font-medium text-gray-900 dark:text-white">{level.title}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{level.desc}</div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* 2. Pick Your Review Style */}
                    <div>
                      <h4 className="text-md font-medium text-gray-900 dark:text-white mb-3">
                        Pick Your Review Style (Optional) – How do you want to learn?
                      </h4>
                      <div className="space-y-3">
                        {[
                          { value: 'questions', title: 'Learn by Solving Questions', desc: 'Practice with questions and exercises.' },
                          { value: 'notes', title: 'Review Notes Only', desc: 'Go over notes and flashcards to refresh your memory.' },
                          { value: 'mix', title: 'Mix Review and Practice', desc: 'Review materials and solve problems together.' }
                        ].map((style) => (
                          <label
                            key={style.value}
                            className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                              newSessionData.reviewStyle === style.value
                                ? 'border-primary bg-primary/5 dark:bg-primary/10'
                                : 'border-gray-300 dark:border-gray-600 hover:border-primary/50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="reviewStyle"
                              value={style.value}
                              checked={newSessionData.reviewStyle === style.value}
                              onChange={(e) => setNewSessionData(prev => ({ ...prev, reviewStyle: e.target.value }))}
                              className="sr-only"
                            />
                            <div className="font-medium text-gray-900 dark:text-white">{style.title}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{style.desc}</div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* 3. Set Your Review Speed */}
                    <div>
                      <h4 className="text-md font-medium text-gray-900 dark:text-white mb-3">
                        Set Your Review Speed – How often do you want to review?
                      </h4>
                      <div className="space-y-3">
                        {[
                          { value: 'basics', title: 'Basics', desc: 'Light and steady — learn at an easy pace.' },
                          { value: 'intermediate', title: 'Intermediate', desc: 'Regular sessions to keep good progress.' },
                          { value: 'intensive', title: 'Intensive', desc: 'Learn more often for faster improvement.' }
                        ].map((speed) => (
                          <label
                            key={speed.value}
                            className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                              newSessionData.reviewSpeed === speed.value
                                ? 'border-primary bg-primary/5 dark:bg-primary/10'
                                : 'border-gray-300 dark:border-gray-600 hover:border-primary/50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="reviewSpeed"
                              value={speed.value}
                              checked={newSessionData.reviewSpeed === speed.value}
                              onChange={(e) => setNewSessionData(prev => ({ ...prev, reviewSpeed: e.target.value }))}
                              className="sr-only"
                            />
                            <div className="font-medium text-gray-900 dark:text-white">{speed.title}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{speed.desc}</div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Date and Time - Only show for custom planning */}
                    {newSessionData.planningType === 'custom' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Date & Time *
                        </label>
                        <input
                          type="datetime-local"
                          value={newSessionData.scheduledTime}
                          onChange={(e) => setNewSessionData(prev => ({ ...prev, scheduledTime: e.target.value }))}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-slate-700 dark:text-white"
                        />
                      </div>
                    )}

                    {/* AI Planning Info - Show for AI planning */}
                    {newSessionData.planningType === 'ai' && (
                      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700">
                        <div className="flex items-start gap-3">
                          <span className="material-icons-outlined text-blue-600 dark:text-blue-400 text-lg">psychology</span>
                          <div>
                            <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">
                              AI will schedule this for you
                            </h4>
                            <p className="text-xs text-blue-600 dark:text-blue-300">
                              Based on your learning patterns and availability, the AI will find the optimal time for this review session.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}


              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700">
                <div>
                  {currentStep > 1 && (
                    <button
                      onClick={() => setCurrentStep(prev => prev - 1)}
                      className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                    >
                      Back
                    </button>
                  )}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setShowNewSessionModal(false);
                      setCurrentStep(1);
                      setNewSessionData({
                        planningType: 'ai',
                        title: '',
                        selectedSubject: null,
                        selectedChapters: [],
                        selectedTopics: [],
                        level: 'beginner',
                        reviewStyle: '',
                        reviewSpeed: 'basics',
                        scheduledTime: '',
                        duration: 30,
                        notes: ''
                      });
                    }}
                    className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                  >
                    Cancel
                  </button>
                  {currentStep < 3 ? (
                    <button
                      onClick={() => setCurrentStep(prev => prev + 1)}
                      disabled={
                        (currentStep === 2 && !newSessionData.selectedSubject)
                      }
                      className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        // Handle session creation here
                        console.log('Creating session:', newSessionData);
                        setShowNewSessionModal(false);
                        setCurrentStep(1);
                        setNewSessionData({
                          planningType: 'ai',
                          title: '',
                          selectedSubject: null,
                          selectedChapters: [],
                          selectedTopics: [],
                          level: 'beginner',
                          reviewStyle: '',
                          reviewSpeed: 'basics',
                          scheduledTime: '',
                          duration: 30,
                          notes: ''
                        });
                      }}
                      disabled={
                        !newSessionData.selectedSubject || 
                        (newSessionData.planningType === 'custom' && !newSessionData.scheduledTime)
                      }
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Create Session
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Reschedule Modal */}
        {showRescheduleModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg w-full max-w-md">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Reschedule Session</h2>
                <button
                  onClick={() => {
                    setShowRescheduleModal(false);
                    setSelectedSessionId('');
                    setRescheduleData({ date: '', time: '', notes: '' });
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <span className="material-icons-outlined">close</span>
                </button>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    New Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={rescheduleData.date}
                    onChange={(e) => setRescheduleData(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-slate-700 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    New Time (Optional)
                  </label>
                  <input
                    type="time"
                    value={rescheduleData.time}
                    onChange={(e) => setRescheduleData(prev => ({ ...prev, time: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-slate-700 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={rescheduleData.notes}
                    onChange={(e) => setRescheduleData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Add any notes about the reschedule..."
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-slate-700 dark:text-white"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-3 p-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => {
                    setShowRescheduleModal(false);
                    setSelectedSessionId('');
                    setRescheduleData({ date: '', time: '', notes: '' });
                  }}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Handle reschedule logic - update session status and date
                    setReviewSessions(prevSessions => 
                      prevSessions.map(session => {
                        if (session.id === selectedSessionId) {
                          // Create new scheduled time
                          let newScheduledTime = session.scheduledTime;
                          
                          // If both date and time are provided, combine them
                          if (rescheduleData.date && rescheduleData.time) {
                            newScheduledTime = new Date(`${rescheduleData.date}T${rescheduleData.time}:00`);
                          }
                          // If only date is provided, keep the original time
                          else if (rescheduleData.date) {
                            const oldTime = session.scheduledTime.toTimeString().split(' ')[0];
                            newScheduledTime = new Date(`${rescheduleData.date}T${oldTime}`);
                          }
                          // If only time is provided, keep the original date
                          else if (rescheduleData.time) {
                            const oldDate = session.scheduledTime.toISOString().split('T')[0];
                            newScheduledTime = new Date(`${oldDate}T${rescheduleData.time}:00`);
                          }

                          // Update the session with new time and status
                          return {
                            ...session,
                            scheduledTime: newScheduledTime,
                            status: 'coming-soon' as const
                          };
                        }
                        return session;
                      })
                    );
                    
                    console.log('Session rescheduled:', selectedSessionId, rescheduleData);
                    setShowRescheduleModal(false);
                    setSelectedSessionId('');
                    setRescheduleData({ date: '', time: '', notes: '' });
                  }}
                  className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                >
                  Reschedule
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Stats Modal */}
        {showStatsModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Review Session Results</h2>
                <button
                  onClick={() => {
                    setShowStatsModal(false);
                    setSelectedSessionId('');
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <span className="material-icons-outlined">close</span>
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {(() => {
                  const selectedSession = reviewSessions.find(s => s.id === selectedSessionId);
                  const results = selectedSession?.results;
                  
                  if (!results) {
                    return (
                      <div className="text-center py-8">
                        <p className="text-gray-500 dark:text-gray-400">No results available for this session.</p>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-6">
                      {/* Session Info */}
                      <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">{selectedSession.title}</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Subject: </span>
                            <span className="text-gray-900 dark:text-white">{selectedSession.subject}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Completed: </span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(results.completedAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Duration: </span>
                            <span className="text-gray-900 dark:text-white">{results.timeSpent} minutes</span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Difficulty: </span>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(selectedSession.difficulty)}`}>
                              {selectedSession.difficulty}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Score Overview */}
                      <div className="text-center">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 text-primary text-3xl font-bold mb-2">
                          {results.score}%
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">Overall Score</p>
                      </div>

                      {/* Question Stats */}
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{results.correctAnswers}</div>
                          <div className="text-sm text-green-600 dark:text-green-400">Correct</div>
                        </div>
                        <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-red-600 dark:text-red-400">{results.wrongAnswers}</div>
                          <div className="text-sm text-red-600 dark:text-red-400">Wrong</div>
                        </div>
                        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{results.totalQuestions}</div>
                          <div className="text-sm text-blue-600 dark:text-blue-400">Total</div>
                        </div>
                      </div>

                      {/* Topic Difficulty Breakdown */}
                      <div>
                        <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Questions by Difficulty</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-green-600 dark:text-green-400 font-medium">Easy Topics</span>
                            <span className="text-gray-900 dark:text-white">{results.topicBreakdown.easy} questions</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-yellow-600 dark:text-yellow-400 font-medium">Medium Topics</span>
                            <span className="text-gray-900 dark:text-white">{results.topicBreakdown.medium} questions</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-red-600 dark:text-red-400 font-medium">Hard Topics</span>
                            <span className="text-gray-900 dark:text-white">{results.topicBreakdown.hard} questions</span>
                          </div>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div>
                        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                          <span>Accuracy</span>
                          <span>{results.score}%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                          <div 
                            className={`h-3 rounded-full transition-all duration-300 ${
                              results.score >= 80 ? 'bg-green-500' : 
                              results.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${results.score}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Topics Covered */}
                      <div>
                        <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Topics Reviewed</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedSession.topics.map((topic, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={() => {
                    setShowStatsModal(false);
                    setSelectedSessionId('');
                  }}
                  className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSessionsPage;