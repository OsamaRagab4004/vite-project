import React, { useState } from 'react';
import TopicEditor from './TopicEditor';

interface Milestone {
  id: string;
  title: string;
  description: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  priority: 'Low' | 'Medium' | 'High';
  dueDate: string;
}

interface Topic {
  id: string;
  title: string;
  level: 'Easy' | 'Medium' | 'Hard';
  knowledgeLevel: 'Basics' | 'Intermediate' | 'Advanced';
  stats?: {
    reviewedSessions: number;
    comingReviewSessions: number;
    learningTime: number;
    practiceTime: number;
    completionRate: number;
    lastAccessed: string;
  };
  excludeFromReview: boolean;
  reviewSession?: {
    enabled: boolean;
    frequency: 'Daily' | 'Weekly' | 'Monthly';
    nextReview: string;
  };
  relatedMilestones?: string[];
}

interface Chapter {
  id: string;
  title: string;
  topics: number;
  level: 'Easy' | 'Medium' | 'Hard';
}

interface Subject {
  id: string;
  title: string;
  chapters: number;
  complexity: 'Easy' | 'Medium' | 'Hard';
}

interface TopicsProps {
  subject: Subject;
  chapter: Chapter;
  onBack: () => void;
}

const Topics: React.FC<TopicsProps> = ({ subject, chapter, onBack }) => {
  const [topics, setTopics] = useState<Topic[]>([
    {
      id: '1',
      title: 'What is AI and How It Transforms Marketing',
      level: 'Easy',
      knowledgeLevel: 'Basics',
      excludeFromReview: false,
      stats: {
        reviewedSessions: 12,
        comingReviewSessions: 3,
        learningTime: 30,
        practiceTime: 15,
        completionRate: 85,
        lastAccessed: '2025-11-01'
      },
      reviewSession: {
        enabled: true,
        frequency: 'Weekly',
        nextReview: '2025-11-08'
      },
      relatedMilestones: ['ms1', 'ms2']
    },
    {
      id: '2',
      title: 'AI Use Cases in Modern Marketing',
      level: 'Easy',
      knowledgeLevel: 'Basics',
      excludeFromReview: false,
      stats: {
        reviewedSessions: 8,
        comingReviewSessions: 2,
        learningTime: 20,
        practiceTime: 12,
        completionRate: 92,
        lastAccessed: '2025-10-30'
      },
      reviewSession: {
        enabled: true,
        frequency: 'Daily',
        nextReview: '2025-11-03'
      },
      relatedMilestones: ['ms1']
    },
    {
      id: '3',
      title: 'ChatGPT for Content Generation',
      level: 'Medium',
      knowledgeLevel: 'Intermediate',
      excludeFromReview: false,
      stats: {
        reviewedSessions: 15,
        comingReviewSessions: 4,
        learningTime: 50,
        practiceTime: 28,
        completionRate: 67,
        lastAccessed: '2025-10-28'
      },
      reviewSession: {
        enabled: false,
        frequency: 'Weekly',
        nextReview: '2025-11-05'
      },
      relatedMilestones: ['ms2', 'ms3']
    },
    {
      id: '4',
      title: 'AI-Driven Customer Personalization',
      level: 'Hard',
      knowledgeLevel: 'Advanced',
      excludeFromReview: true,
      stats: {
        reviewedSessions: 6,
        comingReviewSessions: 0,
        learningTime: 75,
        practiceTime: 45,
        completionRate: 45,
        lastAccessed: '2025-10-25'
      },
      relatedMilestones: ['ms3', 'ms5']
    },
    {
      id: '5',
      title: 'Building AI-Powered Marketing Workflows',
      level: 'Medium',
      knowledgeLevel: 'Intermediate',
      excludeFromReview: false,
      stats: {
        reviewedSessions: 10,
        comingReviewSessions: 1,
        learningTime: 35,
        practiceTime: 21,
        completionRate: 78,
        lastAccessed: '2025-11-01'
      },
      reviewSession: {
        enabled: true,
        frequency: 'Monthly',
        nextReview: '2025-12-01'
      },
      relatedMilestones: ['ms2', 'ms4']
    },
    {
      id: '6',
      title: 'AI Analytics & Performance Tracking',
      level: 'Medium',
      knowledgeLevel: 'Intermediate',
      excludeFromReview: false,
      stats: {
        reviewedSessions: 18,
        comingReviewSessions: 2,
        learningTime: 60,
        practiceTime: 29,
        completionRate: 88,
        lastAccessed: '2025-10-29'
      },
      reviewSession: {
        enabled: true,
        frequency: 'Weekly',
        nextReview: '2025-11-06'
      },
      relatedMilestones: ['ms4', 'ms6']
    },
    {
      id: '7',
      title: 'AI Ethics & Marketing Compliance',
      level: 'Hard',
      knowledgeLevel: 'Advanced',
      excludeFromReview: false,
      stats: {
        reviewedSessions: 5,
        comingReviewSessions: 6,
        learningTime: 25,
        practiceTime: 9,
        completionRate: 23,
        lastAccessed: '2025-10-22'
      },
      relatedMilestones: ['ms5', 'ms6']
    },
    {
      id: '8',
      title: 'Implementing Your First AI Campaign',
      level: 'Easy',
      knowledgeLevel: 'Basics',
      excludeFromReview: false,
      stats: {
        reviewedSessions: 4,
        comingReviewSessions: 1,
        learningTime: 15,
        practiceTime: 10,
        completionRate: 100,
        lastAccessed: '2025-11-02'
      },
      reviewSession: {
        enabled: true,
        frequency: 'Daily',
        nextReview: '2025-11-03'
      },
      relatedMilestones: ['ms6']
    }
  ]);

  const [newTopicName, setNewTopicName] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [showStatsModal, setShowStatsModal] = useState<string | null>(null);
  const [showReviewModal, setShowReviewModal] = useState<string | null>(null);
  const [showMilestonesModal, setShowMilestonesModal] = useState<string | null>(null);

  // Sample milestones data
  const [milestones] = useState<Milestone[]>([
    {
      id: 'ms1',
      title: 'Launch First AI-Powered Campaign',
      description: 'Deploy a complete marketing campaign using AI content generation tools',
      status: 'Completed',
      priority: 'High',
      dueDate: '2025-10-15'
    },
    {
      id: 'ms2',
      title: 'Implement ChatGPT for Social Media',
      description: 'Create and schedule 30 days of AI-generated social media content',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2025-11-10'
    },
    {
      id: 'ms3',
      title: 'Build Customer Segmentation Model',
      description: 'Develop ML-based customer segments and personalization strategy',
      status: 'Not Started',
      priority: 'Medium',
      dueDate: '2025-11-25'
    },
    {
      id: 'ms4',
      title: 'Optimize Email Campaigns with AI',
      description: 'Use AI to improve email open rates and conversions by 25%',
      status: 'In Progress',
      priority: 'Low',
      dueDate: '2025-11-20'
    },
    {
      id: 'ms5',
      title: 'Deploy AI Chatbot for Lead Gen',
      description: 'Launch conversational AI chatbot on website for lead qualification',
      status: 'Not Started',
      priority: 'High',
      dueDate: '2025-12-05'
    },
    {
      id: 'ms6',
      title: 'Create AI Marketing Playbook',
      description: 'Document best practices and create reusable AI marketing templates',
      status: 'Not Started',
      priority: 'Medium',
      dueDate: '2025-12-10'
    }
  ]);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Easy':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Medium':
        return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Hard':
        return 'bg-rose-50 text-rose-600 border-rose-100';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  const handleAddTopic = (e?: React.KeyboardEvent) => {
    if ((!e || e.key === 'Enter') && newTopicName.trim()) {
      const newTopic: Topic = {
        id: Date.now().toString(),
        title: newTopicName.trim(),
        level: 'Easy',
        knowledgeLevel: 'Basics',
        excludeFromReview: false,
        stats: {
          reviewedSessions: 0,
          comingReviewSessions: 0,
          learningTime: 0,
          practiceTime: 0,
          completionRate: 0,
          lastAccessed: new Date().toISOString().split('T')[0]
        }
      };
      setTopics([...topics, newTopic]);
      setNewTopicName('');
    }
  };

  const handlePlusClick = () => {
    handleAddTopic();
  };

  const handleDeleteTopic = (topicId: string) => {
    setTopics(topics.filter(topic => topic.id !== topicId));
  };

  const toggleExcludeFromReview = (topicId: string) => {
    setTopics(topics.map(topic => 
      topic.id === topicId 
        ? { ...topic, excludeFromReview: !topic.excludeFromReview }
        : topic
    ));
  };



  const updateReviewSession = (topicId: string, enabled: boolean, frequency?: 'Daily' | 'Weekly' | 'Monthly') => {
    setTopics(topics.map(topic => 
      topic.id === topicId 
        ? { 
            ...topic, 
            reviewSession: enabled 
              ? { 
                  enabled: true, 
                  frequency: frequency || 'Weekly',
                  nextReview: getNextReviewDate(frequency || 'Weekly')
                }
              : undefined
          }
        : topic
    ));
  };

  const getNextReviewDate = (frequency: 'Daily' | 'Weekly' | 'Monthly'): string => {
    const date = new Date();
    switch (frequency) {
      case 'Daily':
        date.setDate(date.getDate() + 1);
        break;
      case 'Weekly':
        date.setDate(date.getDate() + 7);
        break;
      case 'Monthly':
        date.setMonth(date.getMonth() + 1);
        break;
    }
    return date.toISOString().split('T')[0];
  };

  const getRelatedMilestones = (topicId: string): Milestone[] => {
    const topic = topics.find(t => t.id === topicId);
    if (!topic?.relatedMilestones) return [];
    
    return milestones.filter(milestone => 
      topic.relatedMilestones?.includes(milestone.id)
    );
  };

  // Show TopicEditor if a topic is selected
  if (selectedTopic) {
    return (
      <TopicEditor 
        subject={subject}
        chapter={chapter}
        topic={selectedTopic} 
        onBack={() => setSelectedTopic(null)} 
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-8 pt-6">
          {/* Breadcrumb and Title */}
          <div className="flex items-center gap-3 mb-6">
            <button 
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <span className="material-icons-outlined text-gray-600">arrow_back</span>
            </button>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>My Subjects</span>
              <span className="material-icons-outlined text-xs">chevron_right</span>
              <span>{subject.title}</span>
              <span className="material-icons-outlined text-xs">chevron_right</span>
              <span className="text-gray-900 font-medium">{chapter.title}</span>
            </div>
          </div>

          <div className="text-left mb-6">
            <h1 className="text-4xl font-bold text-gray-900">{chapter.title}</h1>
          </div>

          {/* Topics List */}
          <div className="space-y-2.5">
            {topics.map((topic) => (
              <div
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className="group bg-white hover:bg-gray-50 border border-gray-100 rounded-lg py-2 px-3 transition-all duration-200 hover:shadow-sm cursor-pointer"
              >
                <div className="flex items-center">
                  {/* Topic Info */}
                  <div className="flex items-center gap-2 flex-1">
                    {/* Topic Icon */}
                    <div className="w-7 h-7 bg-gray-100 rounded-md flex items-center justify-center">
                      <span className="material-icons-outlined text-gray-600 text-sm">lightbulb</span>
                    </div>
                    
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium text-gray-900 text-sm mb-1">
                        {topic.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right Side Data */}
                  <div className="flex items-center">
                    {/* Settings Indicators */}
                    <div className="flex items-center gap-1 mr-3">
                      {/* Review Session Indicator */}
                      {topic.reviewSession?.enabled && (
                        <div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center" title={`Review: ${topic.reviewSession.frequency}`}>
                          <span className="material-icons-outlined text-blue-600 text-xs">schedule</span>
                        </div>
                      )}
                      
                      {/* Excluded from Review Indicator */}
                      {topic.excludeFromReview && (
                        <div className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center" title="Excluded from review sessions">
                          <span className="material-icons-outlined text-red-600 text-xs">visibility_off</span>
                        </div>
                      )}
                      

                    </div>

                    {/* Level Badge */}
                    <div className="w-24 flex justify-center">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getLevelColor(topic.level)}`}>
                        {topic.level}
                      </span>
                    </div>

                    {/* Knowledge Level Badge */}
                    <div className="w-28 flex justify-center">
                      <span className="px-2 py-0.5 rounded-full text-xs font-medium border bg-gray-50 text-gray-600 border-gray-100">
                        {topic.knowledgeLevel}
                      </span>
                    </div>

                    {/* Settings Menu */}
                    <div className="w-8 ml-3 relative">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(openMenuId === topic.id ? null : topic.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded-md transition-all duration-200"
                      >
                        <span className="material-icons-outlined text-gray-400 text-sm">more_horiz</span>
                      </button>
                      
                      {/* Dropdown Menu */}
                      {openMenuId === topic.id && (
                        <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-10 min-w-[200px]">
                          {/* Stats Option */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowStatsModal(topic.id);
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                          >
                            <span className="material-icons-outlined text-sm">analytics</span>
                            Stats
                          </button>

                          {/* Exclude from Review Sessions */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleExcludeFromReview(topic.id);
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                          >
                            <div className="flex items-center gap-2">
                              <span className="material-icons-outlined text-sm">
                                {topic.excludeFromReview ? 'visibility_off' : 'visibility'}
                              </span>
                              Exclude from Review
                            </div>
                            <div className={`w-8 h-4 rounded-full transition-colors ${
                              topic.excludeFromReview ? 'bg-red-500' : 'bg-green-500'
                            }`}>
                              <div className={`w-3 h-3 bg-white rounded-full transition-transform mt-0.5 ${
                                topic.excludeFromReview ? 'translate-x-4' : 'translate-x-0.5'
                              }`}></div>
                            </div>
                          </button>

                          {/* Set Review Session */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setShowReviewModal(topic.id);
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                          >
                            <span className="material-icons-outlined text-sm">schedule</span>
                            Set Review Session
                          </button>

                          {/* View Related Milestones */}
                          {topic.relatedMilestones && topic.relatedMilestones.length > 0 && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowMilestonesModal(topic.id);
                                setOpenMenuId(null);
                              }}
                              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                            >
                              <span className="material-icons-outlined text-sm">visibility</span>
                              View Related Milestones ({topic.relatedMilestones.length})
                            </button>
                          )}



                          <hr className="my-1 border-gray-200" />

                          {/* Delete Option */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteTopic(topic.id);
                              setOpenMenuId(null);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                          >
                            <span className="material-icons-outlined text-sm">delete</span>
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Topic */}
          <div className="mt-6">
            <div className="group bg-white hover:bg-gray-50 border border-gray-100 rounded-lg py-2 px-3 transition-all duration-200 cursor-pointer">
              <div className="flex items-center gap-2">
                {/* Plus Icon */}
                <div 
                  onClick={handlePlusClick}
                  className="w-7 h-7 bg-gray-100 hover:bg-gray-200 rounded-md flex items-center justify-center cursor-pointer transition-colors"
                >
                  <span className="material-icons-outlined text-gray-600 text-sm">add</span>
                </div>
                
                {/* Input */}
                <input
                  type="text"
                  value={newTopicName}
                  onChange={(e) => setNewTopicName(e.target.value)}
                  onKeyDown={handleAddTopic}
                  placeholder="Add new topic..."
                  className="flex-1 bg-transparent text-gray-900 text-sm font-medium placeholder-gray-400 focus:outline-none border-none"
                />
              </div>
            </div>
          </div>

          {/* Empty State */}
          {topics.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-icons-outlined text-gray-400 text-2xl">lightbulb</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No topics yet</h3>
              <p className="text-gray-500 mb-6">Get started by adding your first topic</p>
            </div>
          )}
        </div>
      </div>

      {/* Stats Modal */}
      {showStatsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-[90vw]">
            {(() => {
              const topic = topics.find(t => t.id === showStatsModal);
              if (!topic) return null;
              
              return (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Topic Statistics</h3>
                    <button
                      onClick={() => setShowStatsModal(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <span className="material-icons-outlined">close</span>
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="font-medium text-gray-900 mb-2">{topic.title}</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Reviewed Sessions</p>
                          <p className="text-lg font-semibold text-blue-600">{topic.stats?.reviewedSessions || 0}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Coming Reviews</p>
                          <p className="text-lg font-semibold text-orange-600">{topic.stats?.comingReviewSessions || 0}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Learning Time</p>
                          <p className="text-lg font-semibold text-purple-600">{topic.stats?.learningTime || 0} min</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Practice Time</p>
                          <p className="text-lg font-semibold text-indigo-600">{topic.stats?.practiceTime || 0} min</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide">Completion Rate</p>
                          <p className="text-lg font-semibold text-green-600">{topic.stats?.completionRate || 0}%</p>
                        </div>
                      </div>
                      <div className="mt-3">
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Last Accessed</p>
                        <p className="text-sm text-gray-900">{topic.stats?.lastAccessed || 'Never'}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <h5 className="font-medium text-gray-900">Progress Indicators</h5>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-xs text-gray-600 mb-1">
                            <span>Learning Progress</span>
                            <span>{topic.stats?.completionRate || 0}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${topic.stats?.completionRate || 0}%` }}
                            ></div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Review Status</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            topic.excludeFromReview 
                              ? 'bg-red-100 text-red-600' 
                              : 'bg-green-100 text-green-600'
                          }`}>
                            {topic.excludeFromReview ? 'Excluded' : 'Included'}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Milestones</span>
                          <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-600">
                            {topic.relatedMilestones?.length || 0} linked
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Review Session Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-[90vw]">
            {(() => {
              const topic = topics.find(t => t.id === showReviewModal);
              if (!topic) return null;
              
              return (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Review Session Settings</h3>
                    <button
                      onClick={() => setShowReviewModal(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <span className="material-icons-outlined">close</span>
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">{topic.title}</h4>
                      <p className="text-sm text-gray-600 mb-4">Configure automatic review scheduling for this topic</p>
                    </div>
                    
                    <div>
                      <label className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={topic.reviewSession?.enabled || false}
                          onChange={(e) => updateReviewSession(topic.id, e.target.checked)}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm font-medium text-gray-900">Enable Review Sessions</span>
                      </label>
                    </div>
                    
                    {topic.reviewSession?.enabled && (
                      <div className="space-y-3 pl-7">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Review Frequency
                          </label>
                          <select
                            value={topic.reviewSession.frequency}
                            onChange={(e) => updateReviewSession(
                              topic.id, 
                              true, 
                              e.target.value as 'Daily' | 'Weekly' | 'Monthly'
                            )}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          >
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                          </select>
                        </div>
                        
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-1">
                            Next Review Date
                          </label>
                          <input
                            type="date"
                            value={topic.reviewSession.nextReview}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                            readOnly
                          />
                        </div>
                      </div>
                    )}
                    
                    <div className="flex justify-end pt-4">
                      <button
                        onClick={() => setShowReviewModal(null)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* Related Milestones Modal */}
      {showMilestonesModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[32rem] max-w-[90vw] max-h-[80vh] overflow-auto">
            {(() => {
              const topic = topics.find(t => t.id === showMilestonesModal);
              const relatedMilestones = getRelatedMilestones(showMilestonesModal);
              if (!topic) return null;
              
              return (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Related Milestones</h3>
                      <p className="text-sm text-gray-600 mt-1">{topic.title}</p>
                    </div>
                    <button
                      onClick={() => setShowMilestonesModal(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <span className="material-icons-outlined">close</span>
                    </button>
                  </div>
                  
                  {relatedMilestones.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="material-icons-outlined text-gray-400 text-2xl">flag</span>
                      </div>
                      <h4 className="text-lg font-medium text-gray-900 mb-2">No milestones found</h4>
                      <p className="text-gray-500">This topic doesn't have any related milestones yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {relatedMilestones.map((milestone) => (
                        <div key={milestone.id} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-gray-900">{milestone.title}</h4>
                            <div className="flex items-center gap-2">
                              {/* Priority Badge */}
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                milestone.priority === 'High' 
                                  ? 'bg-red-100 text-red-700'
                                  : milestone.priority === 'Medium'
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-blue-100 text-blue-700'
                              }`}>
                                {milestone.priority}
                              </span>
                              {/* Status Badge */}
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                milestone.status === 'Completed' 
                                  ? 'bg-green-100 text-green-700'
                                  : milestone.status === 'In Progress'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-gray-100 text-gray-700'
                              }`}>
                                {milestone.status}
                              </span>
                            </div>
                          </div>
                          
                          <p className="text-sm text-gray-600 mb-3">{milestone.description}</p>
                          
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <div className="flex items-center gap-1">
                              <span className="material-icons-outlined text-xs">schedule</span>
                              <span>Due: {new Date(milestone.dueDate).toLocaleDateString()}</span>
                            </div>
                            
                            <div className="flex items-center gap-1">
                              {milestone.status === 'Completed' && (
                                <>
                                  <span className="material-icons-outlined text-xs text-green-600">check_circle</span>
                                  <span className="text-green-600">Completed</span>
                                </>
                              )}
                              {milestone.status === 'In Progress' && (
                                <>
                                  <span className="material-icons-outlined text-xs text-blue-600">hourglass_top</span>
                                  <span className="text-blue-600">In Progress</span>
                                </>
                              )}
                              {milestone.status === 'Not Started' && (
                                <>
                                  <span className="material-icons-outlined text-xs text-gray-400">radio_button_unchecked</span>
                                  <span>Not Started</span>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex justify-end pt-4 mt-4 border-t border-gray-200">
                    <button
                      onClick={() => setShowMilestonesModal(null)}
                      className="bg-gray-600 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default Topics;