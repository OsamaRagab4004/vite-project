import React, { useState } from 'react';

interface Milestone {
  id: string;
  title: string;
  subject: string;
  chapter: string;
  topic: string;
  dueTime: string;
  completed: boolean;
  timerRunning?: boolean;
  timerSeconds?: number;
  timerStartTime?: number;
}

interface ReviewSession {
  id: string;
  title: string;
  subject: string;
  time: string;
  duration: number;
  started?: boolean;
  startTime?: number;
}

interface Distraction {
  id: string;
  reason: string;
  duration: number;
  timestamp: Date;
  type: 'break' | 'distraction';
}

const TrackingPage: React.FC = () => {
  const [showDistractionModal, setShowDistractionModal] = useState(false);
  const [distractionReason, setDistractionReason] = useState('');
  const [selectedDuration, setSelectedDuration] = useState<5 | 10 | 15>(5);
  const [distractions, setDistractions] = useState<Distraction[]>([]);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [timeTrackMode, setTimeTrackMode] = useState<'break' | 'distraction'>('break');
  const [, setTick] = useState(0); // For timer updates
  const [reviewSessions, setReviewSessions] = useState<ReviewSession[]>([
    {
      id: '1',
      title: 'AI Content Generation Workshop',
      subject: 'AI-Powered Content Marketing',
      time: '11:00 AM',
      duration: 30,
      started: false
    },
    {
      id: '2',
      title: 'Social Media Strategy Practice',
      subject: 'Social Media Marketing Strategy',
      time: '3:00 PM',
      duration: 25,
      started: false
    },
    {
      id: '3',
      title: 'Email Automation Review',
      subject: 'Email Marketing & Automation',
      time: '6:00 PM',
      duration: 20,
      started: false
    }
  ]);
  const [milestones, setMilestones] = useState<Milestone[]>([
    {
      id: '1',
      title: 'Launch First AI-Powered Campaign',
      subject: 'AI-Powered Content Marketing',
      chapter: 'AI Content Creation Strategies',
      topic: 'ChatGPT for Content Generation',
      dueTime: '10:00 AM',
      completed: false,
      timerRunning: false,
      timerSeconds: 0
    },
    {
      id: '2',
      title: 'Implement ChatGPT for Social Media',
      subject: 'Social Media Marketing Strategy',
      chapter: 'Content Planning',
      topic: 'AI-Driven Customer Personalization',
      dueTime: '2:00 PM',
      completed: false,
      timerRunning: false,
      timerSeconds: 0
    },
    {
      id: '3',
      title: 'Optimize Email Campaigns with AI',
      subject: 'Email Marketing & Automation',
      chapter: 'Marketing Automation',
      topic: 'Building AI-Powered Marketing Workflows',
      dueTime: '4:30 PM',
      completed: false,
      timerRunning: false,
      timerSeconds: 0
    },
    {
      id: '4',
      title: 'Build Customer Segmentation Model',
      subject: 'Machine Learning for Customer Analytics',
      chapter: 'Data Analysis',
      topic: 'AI Marketing Analytics & Insights',
      dueTime: '5:00 PM',
      completed: false,
      timerRunning: false,
      timerSeconds: 0
    }
  ]);

  // Timer effect
  React.useEffect(() => {
    const interval = setInterval(() => {
      const hasRunningTimer = milestones.some(m => m.timerRunning);
      if (hasRunningTimer) {
        setTick(t => t + 1); // Force re-render for timer
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [milestones]);

  // Today's date
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  // Calculate stats
  const completedMilestones = milestones.filter(m => m.completed).length;
  const totalMilestones = milestones.length;
  const progressPercentage = Math.round((completedMilestones / totalMilestones) * 100);
  const totalBreakTime = distractions.filter(d => d.type === 'break').reduce((acc, d) => acc + d.duration, 0);
  const totalDistractionTime = distractions.filter(d => d.type === 'distraction').reduce((acc, d) => acc + d.duration, 0);

  // Get unique subjects for today
  const todaysSubjects = Array.from(new Set(milestones.map(m => m.subject)));

  // Helper function to get current timer seconds
  const getCurrentTimerSeconds = (milestone: Milestone): number => {
    const baseSeconds = milestone.timerSeconds || 0;
    if (milestone.timerRunning && milestone.timerStartTime) {
      const elapsed = Math.floor((Date.now() - milestone.timerStartTime) / 1000);
      return baseSeconds + elapsed;
    }
    return baseSeconds;
  };

  // Calculate total tracked time vs scheduled time
  const totalTrackedSeconds = milestones.reduce((acc, m) => acc + getCurrentTimerSeconds(m), 0);
  const totalTrackedMinutes = Math.floor(totalTrackedSeconds / 60);
  
  // Estimate: 30 min per milestone + review session durations
  const estimatedMilestoneMinutes = milestones.length * 30;
  const reviewSessionMinutes = reviewSessions.reduce((acc, s) => acc + s.duration, 0);
  const totalScheduledMinutes = estimatedMilestoneMinutes + reviewSessionMinutes;

  const handleAddDistraction = (duration: number) => {
    const label = timeTrackMode === 'break' ? 'Break' : 'Distraction';
    const newDistraction: Distraction = {
      id: Date.now().toString(),
      reason: distractionReason || `${label} - ${duration}m`,
      duration: duration,
      timestamp: new Date(),
      type: timeTrackMode
    };
    setDistractions([...distractions, newDistraction]);
    setDistractionReason('');
    setShowDistractionModal(false);
  };

  const toggleMilestone = (id: string) => {
    setMilestones(milestones.map(m => 
      m.id === id ? { ...m, completed: !m.completed, timerRunning: false } : m
    ));
  };

  const toggleTimer = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMilestones(milestones.map(m => {
      if (m.id === id) {
        if (m.timerRunning) {
          // Stop timer - calculate final elapsed time
          const elapsed = m.timerStartTime ? Math.floor((Date.now() - m.timerStartTime) / 1000) : 0;
          const totalSeconds = (m.timerSeconds || 0) + elapsed;
          return { 
            ...m, 
            timerRunning: false, 
            timerStartTime: undefined,
            timerSeconds: totalSeconds
          };
        } else {
          // Start timer - record start time
          return { 
            ...m, 
            timerRunning: true, 
            timerStartTime: Date.now()
          };
        }
      }
      return m;
    }));
  };

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startReviewSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setReviewSessions(reviewSessions.map(s =>
      s.id === id ? { ...s, started: true, startTime: Date.now() } : s
    ));
  };

  return (
    <div className="h-screen overflow-auto bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="max-w-7xl mx-auto p-4 space-y-3">
        {/* Header with Actions */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Today's Focus 🎯
            </h1>
            <p className="text-xs text-gray-600 dark:text-gray-400">{today}</p>
          </div>
          
          <div className="flex items-center gap-2">
            {/* AI Voice Assistant */}
            <button
              onClick={() => setIsVoiceActive(!isVoiceActive)}
              className={`p-2 rounded-full transition-all ${
                isVoiceActive
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg animate-pulse'
                  : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 shadow hover:shadow-md'
              }`}
              title="AI Voice Assistant"
            >
              <span className="material-icons-outlined text-sm">
                {isVoiceActive ? 'mic' : 'mic_none'}
              </span>
            </button>

            {/* Time Tracking Mode Toggle & Buttons */}
            <div className="flex items-center gap-2">
              {/* Toggle Button */}
              <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg p-0.5 shadow">
                <button
                  onClick={() => setTimeTrackMode('break')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    timeTrackMode === 'break'
                      ? 'bg-green-500 text-white shadow'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
                  }`}
                >
                  Break
                </button>
                <button
                  onClick={() => setTimeTrackMode('distraction')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                    timeTrackMode === 'distraction'
                      ? 'bg-orange-500 text-white shadow'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700'
                  }`}
                >
                  Distraction
                </button>
              </div>

              {/* Duration Buttons */}
              <div className="flex items-center gap-1">
                {[5, 10, 15].map((duration) => (
                  <button
                    key={duration}
                    onClick={() => handleAddDistraction(duration)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-colors shadow ${
                      timeTrackMode === 'break'
                        ? 'bg-green-500 hover:bg-green-600'
                        : 'bg-orange-500 hover:bg-orange-600'
                    }`}
                    title={`${duration} min ${timeTrackMode}`}
                  >
                    {duration}m
                  </button>
                ))}
                <button
                  onClick={() => setShowDistractionModal(true)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    timeTrackMode === 'break'
                      ? 'bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/40'
                      : 'bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/40'
                  }`}
                  title={`Custom ${timeTrackMode}`}
                >
                  <span className={`material-icons-outlined text-sm ${
                    timeTrackMode === 'break'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-orange-600 dark:text-orange-400'
                  }`}>more_horiz</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Row - More Compact */}
        <div className="grid grid-cols-6 gap-2">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow border-l-2 border-blue-500">
            <div className="text-xl font-bold text-gray-900 dark:text-white">
              {completedMilestones}/{totalMilestones}
            </div>
            <div className="text-[10px] text-gray-600 dark:text-gray-400 font-medium">Milestones</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow border-l-2 border-purple-500">
            <div className="text-xl font-bold text-gray-900 dark:text-white">
              {reviewSessions.length}
            </div>
            <div className="text-[10px] text-gray-600 dark:text-gray-400 font-medium">Reviews</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow border-l-2 border-teal-500">
            <div className="text-xl font-bold text-gray-900 dark:text-white">
              {todaysSubjects.length}
            </div>
            <div className="text-[10px] text-gray-600 dark:text-gray-400 font-medium">Subjects</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow border-l-2 border-green-500">
            <div className="text-xl font-bold text-gray-900 dark:text-white">
              {totalBreakTime}m
            </div>
            <div className="text-[10px] text-gray-600 dark:text-gray-400 font-medium">Breaks</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow border-l-2 border-orange-500">
            <div className="text-xl font-bold text-gray-900 dark:text-white">
              {totalDistractionTime}m
            </div>
            <div className="text-[10px] text-gray-600 dark:text-gray-400 font-medium">Distractions</div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-2 shadow border-l-2 border-indigo-500">
            <div className="text-base font-bold text-gray-900 dark:text-white flex items-baseline gap-1">
              <span>{totalTrackedMinutes}m</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">/</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">{totalScheduledMinutes}m</span>
            </div>
            <div className="text-[10px] text-gray-600 dark:text-gray-400 font-medium">Time Tracked</div>
          </div>
        </div>

        {/* Progress Overview - Inline */}
        <div className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow">
          <div className="flex items-center gap-3">
            <span className="material-icons-outlined text-indigo-500 text-sm">trending_up</span>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600 dark:text-gray-400">Progress</span>
                <span className="font-bold text-lg bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {progressPercentage}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Milestones Board */}
          <div className="md:col-span-2 bg-white dark:bg-slate-800 rounded-lg p-3 shadow">
            <h2 className="text-sm font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
              <span className="material-icons-outlined text-blue-500 text-base">event_note</span>
              Today's Milestones
            </h2>

            <div className="space-y-2">
              {milestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className={`border rounded-lg p-2 transition-all ${
                    milestone.completed
                      ? 'border-green-300 bg-green-50 dark:bg-green-900/20 dark:border-green-700'
                      : milestone.timerRunning
                      ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-600'
                      : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div 
                      className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer ${
                        milestone.completed
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-300 dark:border-gray-600'
                      }`}
                      onClick={() => toggleMilestone(milestone.id)}
                    >
                      {milestone.completed && (
                        <span className="text-white text-xs font-bold">✓</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className={`text-sm font-medium ${
                          milestone.completed
                            ? 'text-gray-500 dark:text-gray-400 line-through'
                            : 'text-gray-900 dark:text-white'
                        }`}>
                          {milestone.title}
                        </h3>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 flex items-center gap-0.5 flex-shrink-0 ml-2">
                          <span className="material-icons-outlined text-xs">schedule</span>
                          {milestone.dueTime}
                        </span>
                      </div>

                      {/* Hierarchy Path */}
                      <div className="flex items-center gap-1 text-[10px] text-gray-500 dark:text-gray-400 flex-wrap mb-1">
                        <span className="material-icons-outlined text-[10px]">folder_open</span>
                        <span className="truncate">{milestone.subject}</span>
                        <span>›</span>
                        <span className="truncate">{milestone.chapter}</span>
                        <span>›</span>
                        <span className="truncate text-indigo-600 dark:text-indigo-400">{milestone.topic}</span>
                      </div>

                      {/* Timer Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={(e) => toggleTimer(milestone.id, e)}
                          className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
                            milestone.timerRunning
                              ? 'bg-red-500 text-white hover:bg-red-600'
                              : 'bg-blue-500 text-white hover:bg-blue-600'
                          }`}
                        >
                          <span className="material-icons-outlined text-xs">
                            {milestone.timerRunning ? 'stop' : 'play_arrow'}
                          </span>
                          {milestone.timerRunning ? 'Stop' : 'Start'}
                        </button>
                        
                        {getCurrentTimerSeconds(milestone) > 0 && (
                          <span className={`text-xs font-mono font-semibold ${
                            milestone.timerRunning 
                              ? 'text-blue-600 dark:text-blue-400' 
                              : 'text-gray-600 dark:text-gray-400'
                          }`}>
                            {formatTime(getCurrentTimerSeconds(milestone))}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Review Sessions */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
              <span className="material-icons-outlined text-purple-500 text-base">school</span>
              Review Sessions
            </h3>

            <div className="space-y-1.5">
              {reviewSessions.map((session) => (
                <div
                  key={session.id}
                  className={`border rounded p-2 transition-all ${
                    session.started
                      ? 'bg-purple-100 dark:bg-purple-900/30 border-purple-400 dark:border-purple-600'
                      : 'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800'
                  }`}
                >
                  <div className="font-medium text-gray-900 dark:text-white text-xs mb-0.5">
                    {session.title}
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-gray-600 dark:text-gray-400 mb-1">
                    <span className="flex items-center gap-0.5">
                      <span className="material-icons-outlined text-[10px]">schedule</span>
                      {session.time}
                    </span>
                    <span className="bg-purple-200 dark:bg-purple-800 px-1.5 py-0.5 rounded-full">
                      {session.duration}m
                    </span>
                  </div>
                  
                  {/* Start Session Button */}
                  {!session.started ? (
                    <button
                      onClick={(e) => startReviewSession(session.id, e)}
                      className="w-full flex items-center justify-center gap-1 px-2 py-1 rounded text-xs font-medium bg-purple-500 text-white hover:bg-purple-600 transition-colors mt-1"
                    >
                      <span className="material-icons-outlined text-xs">play_arrow</span>
                      Start Session
                    </button>
                  ) : (
                    <div className="flex items-center justify-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-400 mt-1">
                      <span className="material-icons-outlined text-xs animate-pulse">circle</span>
                      In Progress
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Today's Subjects */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
              <span className="material-icons-outlined text-indigo-500 text-base">menu_book</span>
              Active Subjects
            </h3>

            <div className="space-y-1.5">
              {todaysSubjects.map((subject, index) => {
                const subjectMilestones = milestones.filter(m => m.subject === subject);
                const completed = subjectMilestones.filter(m => m.completed).length;
                const total = subjectMilestones.length;
                const percentage = Math.round((completed / total) * 100);

                return (
                  <div key={index} className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded p-2">
                    <div className="font-medium text-gray-900 dark:text-white text-xs mb-1">
                      {subject}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-1.5 rounded-full transition-all"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-[10px] font-semibold text-gray-700 dark:text-gray-300">
                        {completed}/{total}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Break Time Chart */}
          {distractions.length > 0 && (
            <div className="bg-white dark:bg-slate-800 rounded-lg p-3 shadow">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                <span className="material-icons-outlined text-orange-500 text-base">schedule</span>
                Recent Activity
              </h3>

              <div className="space-y-1 max-h-40 overflow-y-auto">
                {distractions.slice(-8).reverse().map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between text-[10px] rounded p-1.5 ${
                      item.type === 'break'
                        ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                        : 'bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800'
                    }`}
                  >
                    <div className="flex items-center gap-1 flex-1 truncate">
                      <span className={`text-xs ${
                        item.type === 'break'
                          ? 'text-green-600 dark:text-green-400'
                          : 'text-orange-600 dark:text-orange-400'
                      }`}>
                        {item.type === 'break' ? '☕' : '📱'}
                      </span>
                      <span className="text-gray-700 dark:text-gray-300 truncate">
                        {item.reason}
                      </span>
                    </div>
                    <span className={`font-semibold ml-2 ${
                      item.type === 'break'
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-orange-600 dark:text-orange-400'
                    }`}>
                      {item.duration}m
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Custom Distraction Modal */}
      {showDistractionModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 transform transition-all">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Custom {timeTrackMode === 'break' ? 'Break' : 'Distraction'}
              </h3>
              <button
                onClick={() => setShowDistractionModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <span className="material-icons-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Reason (optional)
                </label>
                <input
                  type="text"
                  value={distractionReason}
                  onChange={(e) => setDistractionReason(e.target.value)}
                  placeholder={timeTrackMode === 'break' ? "e.g., Coffee break, Lunch..." : "e.g., Phone call, Social media..."}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-slate-700 dark:text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Duration
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[5, 10, 15].map((duration) => (
                    <button
                      key={duration}
                      onClick={() => setSelectedDuration(duration as 5 | 10 | 15)}
                      className={`py-2 px-4 rounded-lg text-sm font-medium transition-all ${
                        selectedDuration === duration
                          ? timeTrackMode === 'break'
                            ? 'bg-green-500 text-white shadow-lg'
                            : 'bg-orange-500 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                      }`}
                    >
                      {duration}m
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDistractionModal(false)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => handleAddDistraction(selectedDuration)}
                className={`flex-1 px-4 py-2 rounded-lg text-white font-medium transition-colors text-sm ${
                  timeTrackMode === 'break'
                    ? 'bg-green-500 hover:bg-green-600'
                    : 'bg-orange-500 hover:bg-orange-600'
                }`}
              >
                Add {timeTrackMode === 'break' ? 'Break' : 'Distraction'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackingPage;
