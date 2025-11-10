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
}

interface MemberParticipation {
  memberId: string;
  memberName: string;
  memberAvatar: string;
  score: number;
  completedAt: Date;
  timeSpent: number;
  correctAnswers: number;
  wrongAnswers: number;
}

interface ReviewSession {
  id: string;
  title: string;
  subject: string;
  scheduledTime: Date;
  duration: number; // in minutes
  status: 'coming-soon' | 'in-progress';
  topics: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  participantsCount: number;
  lastParticipationDate?: Date;
  memberParticipations: MemberParticipation[];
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

const RoomReviews: React.FC = () => {
  const [activeSessionTab, setActiveSessionTab] = useState<'all' | 'coming-soon' | 'in-progress'>('all');
  const [showReviewContent, setShowReviewContent] = useState(false);
  const [showMemberStatsModal, setShowMemberStatsModal] = useState(false);
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');


  // Sample subjects data (room-specific subjects can be customized here)
  const subjects: Subject[] = [
    {
      id: '1',
      title: 'Mathematics',
      chapters: [
        { id: '1-1', title: 'Algebra', topics: ['Linear Equations', 'Quadratic Functions', 'Polynomials'] },
        { id: '1-2', title: 'Geometry', topics: ['Triangles', 'Circles', 'Area Calculations'] },
        { id: '1-3', title: 'Calculus', topics: ['Derivatives', 'Integrals', 'Limits'] }
      ]
    },
    {
      id: '2',
      title: 'Computer Science',
      chapters: [
        { id: '2-1', title: 'Programming Fundamentals', topics: ['Variables', 'Functions', 'Loops', 'Conditionals'] },
        { id: '2-2', title: 'Data Structures', topics: ['Arrays', 'Lists', 'Trees', 'Graphs'] },
        { id: '2-3', title: 'Algorithms', topics: ['Sorting', 'Searching', 'Dynamic Programming'] }
      ]
    },
    {
      id: '3',
      title: 'Biology',
      chapters: [
        { id: '3-1', title: 'Cell Biology', topics: ['Cell Structure', 'Mitosis', 'Meiosis'] },
        { id: '3-2', title: 'Genetics', topics: ['DNA', 'RNA', 'Inheritance'] },
        { id: '3-3', title: 'Evolution', topics: ['Natural Selection', 'Adaptation', 'Speciation'] }
      ]
    },
    {
      id: '4',
      title: 'Physics',
      chapters: [
        { id: '4-1', title: 'Mechanics', topics: ['Force', 'Motion', 'Energy'] },
        { id: '4-2', title: 'Thermodynamics', topics: ['Heat', 'Temperature', 'Entropy'] },
        { id: '4-3', title: 'Electromagnetism', topics: ['Electric Fields', 'Magnetic Fields', 'Waves'] }
      ]
    }
  ];

  // Sample review sessions data (room-specific sessions)
  const [reviewSessions] = useState<ReviewSession[]>([
    {
      id: '1',
      title: 'JavaScript Fundamentals Review',
      subject: 'Programming',
      scheduledTime: new Date('2025-11-02T10:00:00'),
      duration: 30,
      status: 'coming-soon',
      topics: ['Variables', 'Functions', 'Objects'],
      difficulty: 'medium',
      participantsCount: 0,
      memberParticipations: []
    },
    {
      id: '2',
      title: 'Biology Chapter 5 Quiz',
      subject: 'Biology',
      scheduledTime: new Date('2025-11-01T14:00:00'),
      duration: 45,
      status: 'in-progress',
      topics: ['Cell Structure', 'Mitosis', 'Meiosis'],
      difficulty: 'hard',
      participantsCount: 3,
      lastParticipationDate: new Date('2025-11-02T18:30:00'),
      memberParticipations: [
        {
          memberId: '1',
          memberName: 'Alice Johnson',
          memberAvatar: '👩‍💼',
          score: 88,
          completedAt: new Date('2025-11-02T15:20:00'),
          timeSpent: 42,
          correctAnswers: 18,
          wrongAnswers: 4
        },
        {
          memberId: '2',
          memberName: 'Bob Smith',
          memberAvatar: '👨‍💻',
          score: 92,
          completedAt: new Date('2025-11-02T16:45:00'),
          timeSpent: 38,
          correctAnswers: 20,
          wrongAnswers: 2
        },
        {
          memberId: '3',
          memberName: 'Carol Davis',
          memberAvatar: '👩‍🔬',
          score: 75,
          completedAt: new Date('2025-11-02T18:30:00'),
          timeSpent: 48,
          correctAnswers: 15,
          wrongAnswers: 7
        }
      ]
    },
    {
      id: '3',
      title: 'Math Algebra Practice',
      subject: 'Mathematics',
      scheduledTime: new Date('2025-10-31T16:00:00'),
      duration: 25,
      status: 'in-progress',
      topics: ['Linear Equations', 'Quadratic Functions'],
      difficulty: 'medium',
      participantsCount: 5,
      lastParticipationDate: new Date('2025-11-03T09:15:00'),
      memberParticipations: [
        {
          memberId: '1',
          memberName: 'Alice Johnson',
          memberAvatar: '👩‍💼',
          score: 95,
          completedAt: new Date('2025-10-31T17:10:00'),
          timeSpent: 22,
          correctAnswers: 19,
          wrongAnswers: 1
        },
        {
          memberId: '2',
          memberName: 'Bob Smith',
          memberAvatar: '👨‍💻',
          score: 82,
          completedAt: new Date('2025-11-01T10:30:00'),
          timeSpent: 28,
          correctAnswers: 16,
          wrongAnswers: 4
        },
        {
          memberId: '3',
          memberName: 'Carol Davis',
          memberAvatar: '👩‍🔬',
          score: 90,
          completedAt: new Date('2025-11-01T14:20:00'),
          timeSpent: 24,
          correctAnswers: 18,
          wrongAnswers: 2
        },
        {
          memberId: '4',
          memberName: 'David Wilson',
          memberAvatar: '👨‍🎓',
          score: 78,
          completedAt: new Date('2025-11-02T11:00:00'),
          timeSpent: 30,
          correctAnswers: 15,
          wrongAnswers: 5
        },
        {
          memberId: '5',
          memberName: 'Eva Chen',
          memberAvatar: '👩‍🎨',
          score: 88,
          completedAt: new Date('2025-11-03T09:15:00'),
          timeSpent: 26,
          correctAnswers: 17,
          wrongAnswers: 3
        }
      ]
    },
    {
      id: '4',
      title: 'History Timeline Review',
      subject: 'History',
      scheduledTime: new Date('2025-11-03T11:00:00'),
      duration: 20,
      status: 'coming-soon',
      topics: ['World War II', 'Cold War'],
      difficulty: 'easy',
      participantsCount: 0,
      memberParticipations: []
    },
    {
      id: '5',
      title: 'Chemistry Reactions',
      subject: 'Chemistry',
      scheduledTime: new Date('2025-10-30T09:00:00'),
      duration: 35,
      status: 'in-progress',
      topics: ['Organic Chemistry', 'Chemical Bonds'],
      difficulty: 'hard',
      participantsCount: 2,
      lastParticipationDate: new Date('2025-11-01T16:45:00'),
      memberParticipations: [
        {
          memberId: '1',
          memberName: 'Alice Johnson',
          memberAvatar: '👩‍💼',
          score: 94,
          completedAt: new Date('2025-10-30T10:15:00'),
          timeSpent: 33,
          correctAnswers: 23,
          wrongAnswers: 2
        },
        {
          memberId: '4',
          memberName: 'David Wilson',
          memberAvatar: '👨‍🎓',
          score: 86,
          completedAt: new Date('2025-11-01T16:45:00'),
          timeSpent: 36,
          correctAnswers: 21,
          wrongAnswers: 4
        }
      ]
    },
    {
      id: '6',
      title: 'English Literature Discussion',
      subject: 'English',
      scheduledTime: new Date('2025-10-29T15:00:00'),
      duration: 40,
      status: 'in-progress',
      topics: ['Shakespeare', 'Poetry Analysis'],
      difficulty: 'medium',
      participantsCount: 4,
      lastParticipationDate: new Date('2025-11-02T20:10:00'),
      memberParticipations: [
        {
          memberId: '2',
          memberName: 'Bob Smith',
          memberAvatar: '👨‍💻',
          score: 80,
          completedAt: new Date('2025-10-30T11:20:00'),
          timeSpent: 38,
          correctAnswers: 16,
          wrongAnswers: 4
        },
        {
          memberId: '3',
          memberName: 'Carol Davis',
          memberAvatar: '👩‍🔬',
          score: 85,
          completedAt: new Date('2025-10-31T09:30:00'),
          timeSpent: 35,
          correctAnswers: 17,
          wrongAnswers: 3
        },
        {
          memberId: '4',
          memberName: 'David Wilson',
          memberAvatar: '👨‍🎓',
          score: 92,
          completedAt: new Date('2025-11-01T14:50:00'),
          timeSpent: 40,
          correctAnswers: 18,
          wrongAnswers: 2
        },
        {
          memberId: '5',
          memberName: 'Eva Chen',
          memberAvatar: '👩‍🎨',
          score: 88,
          completedAt: new Date('2025-11-02T20:10:00'),
          timeSpent: 37,
          correctAnswers: 17,
          wrongAnswers: 3
        }
      ]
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
    <div className="h-full overflow-auto bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto p-6 pb-20">
        {/* Header - Customized for Room */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Room Review Sessions</h1>
            <p className="text-gray-600 dark:text-gray-400">Collaborative learning review sessions for room members</p>
          </div>
          <button
            onClick={() => console.log('Create new session')}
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
                { id: 'all', label: 'All Sessions', count: getTabCount('all') },
                { id: 'coming-soon', label: 'Upcoming', count: getTabCount('coming-soon') },
                { id: 'in-progress', label: 'In Progress', count: getTabCount('in-progress') }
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

              {/* Participation Info */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <span className="material-icons-outlined text-base">people</span>
                    Participants
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {session.participantsCount} {session.participantsCount === 1 ? 'member' : 'members'}
                  </span>
                </div>
                {session.lastParticipationDate && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
                      <span className="material-icons-outlined text-sm">event</span>
                      <span className="text-xs">{formatDate(session.lastParticipationDate)}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Footer - Always at bottom */}
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(session.difficulty)}`}>
                  {session.difficulty}
                </span>
                <div className="flex items-center gap-2 min-w-[120px] justify-end">
                  {(session.status === 'coming-soon' || session.status === 'in-progress') && (
                    <button 
                      onClick={() => {
                        setSelectedSessionId(session.id);
                        setShowReviewContent(true);
                      }}
                      className="text-primary hover:text-primary/80 text-sm font-medium whitespace-nowrap"
                    >
                      {session.status === 'coming-soon' ? 'Start Review' : 'Join Review'}
                    </button>
                  )}
                  {session.participantsCount > 0 && (
                    <button 
                      onClick={() => {
                        setSelectedSessionId(session.id);
                        setShowMemberStatsModal(true);
                      }}
                      className="p-2 text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      title="View Member Stats"
                    >
                      <span className="material-icons-outlined text-lg">leaderboard</span>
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
                ? 'No review sessions scheduled yet for this room.' 
                : `No ${activeSessionTab.replace('-', ' ')} sessions found.`}
            </p>
          </div>
        )}

        {/* Member Stats Modal */}
        {showMemberStatsModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg w-full max-w-4xl max-h-[80vh] overflow-y-auto">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Member Statistics</h2>
                <button
                  onClick={() => {
                    setShowMemberStatsModal(false);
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
                  
                  if (!selectedSession) {
                    return (
                      <div className="text-center py-8">
                        <p className="text-gray-500 dark:text-gray-400">Session not found.</p>
                      </div>
                    );
                  }

                  const participations = selectedSession.memberParticipations;
                  const avgScore = participations.length > 0 
                    ? Math.round(participations.reduce((sum, p) => sum + p.score, 0) / participations.length)
                    : 0;
                  const avgTimeSpent = participations.length > 0
                    ? Math.round(participations.reduce((sum, p) => sum + p.timeSpent, 0) / participations.length)
                    : 0;
                  const totalCorrect = participations.reduce((sum, p) => sum + p.correctAnswers, 0);
                  const totalWrong = participations.reduce((sum, p) => sum + p.wrongAnswers, 0);
                  const totalQuestions = totalCorrect + totalWrong;

                  return (
                    <div className="space-y-6">
                      {/* Session Info */}
                      <div className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">{selectedSession.title}</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Subject: </span>
                            <span className="text-gray-900 dark:text-white">{selectedSession.subject}</span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Participants: </span>
                            <span className="text-gray-900 dark:text-white">{participations.length} members</span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Difficulty: </span>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(selectedSession.difficulty)}`}>
                              {selectedSession.difficulty}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-600 dark:text-gray-400">Avg Score: </span>
                            <span className="text-gray-900 dark:text-white font-semibold">{avgScore}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Overall Statistics */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{avgScore}%</div>
                          <div className="text-sm text-blue-600 dark:text-blue-400">Average Score</div>
                        </div>
                        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-green-600 dark:text-green-400">{totalCorrect}</div>
                          <div className="text-sm text-green-600 dark:text-green-400">Total Correct</div>
                        </div>
                        <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{avgTimeSpent}m</div>
                          <div className="text-sm text-orange-600 dark:text-orange-400">Avg Time</div>
                        </div>
                        <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{totalQuestions}</div>
                          <div className="text-sm text-purple-600 dark:text-purple-400">Total Questions</div>
                        </div>
                      </div>

                      {/* Difficulty Analysis */}
                      <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Session Difficulty Analysis</h4>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700 dark:text-gray-300">Performance Level</span>
                            <div className="flex items-center gap-2">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                avgScore >= 85 ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                                avgScore >= 70 ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                                'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                              }`}>
                                {avgScore >= 85 ? 'Excellent' : avgScore >= 70 ? 'Good' : 'Needs Improvement'}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700 dark:text-gray-300">Completion Rate</span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0}%
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-gray-700 dark:text-gray-300">Time Efficiency</span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {avgTimeSpent <= selectedSession.duration ? 'Within Target' : 'Over Target'}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Individual Member Results */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Individual Member Results</h4>
                        <div className="space-y-3">
                          {participations
                            .sort((a, b) => b.score - a.score)
                            .map((participation, index) => (
                            <div key={participation.memberId} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
                              <div className="flex items-center gap-3 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                                  index === 0 ? 'bg-yellow-500' : 
                                  index === 1 ? 'bg-gray-400' : 
                                  index === 2 ? 'bg-orange-600' : 'bg-blue-500'
                                }`}>
                                  {index + 1}
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-lg">{participation.memberAvatar}</span>
                                  <span className="font-medium text-gray-900 dark:text-white">{participation.memberName}</span>
                                </div>
                              </div>
                              <div className="grid grid-cols-4 gap-6 text-sm">
                                <div className="text-center">
                                  <div className="font-bold text-gray-900 dark:text-white">{participation.score}%</div>
                                  <div className="text-gray-600 dark:text-gray-400">Score</div>
                                </div>
                                <div className="text-center">
                                  <div className="font-bold text-green-600 dark:text-green-400">{participation.correctAnswers}</div>
                                  <div className="text-gray-600 dark:text-gray-400">Correct</div>
                                </div>
                                <div className="text-center">
                                  <div className="font-bold text-red-600 dark:text-red-400">{participation.wrongAnswers}</div>
                                  <div className="text-gray-600 dark:text-gray-400">Wrong</div>
                                </div>
                                <div className="text-center">
                                  <div className="font-bold text-gray-900 dark:text-white">{participation.timeSpent}m</div>
                                  <div className="text-gray-600 dark:text-gray-400">Time</div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Topics Covered */}
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Topics Covered</h4>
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
                    setShowMemberStatsModal(false);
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

export default RoomReviews;
