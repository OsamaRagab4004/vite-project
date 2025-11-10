import React, { useState } from 'react';

const AIConsultantPage: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'feed' | 'composer' | 'analytics'>('feed');
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>({
    post1: false,
    post2: false,
    post3: false,
  });
  
  // Post Composer States
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [postContent, setPostContent] = useState<string>('');
  const [aiReactions, setAiReactions] = useState<Array<{ agent: string; message: string; color: string }>>([]);
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Handle mood selection
  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    // Trigger AI reaction based on mood
    const moodReactions: { [key: string]: { agent: string; message: string; color: string }[] } = {
      happy: [
        { agent: '@MotivaBot', message: 'Love the positive energy! ☀️', color: 'amber' }
      ],
      calm: [
        { agent: '@MindMuse', message: 'Sounds like you\'re reflecting deeply today 🌙', color: 'blue' }
      ],
      stressed: [
        { agent: '@CareAI', message: 'I\'m here to support you through this 💗', color: 'pink' }
      ],
      thoughtful: [
        { agent: '@ReflectAI', message: 'Deep thoughts emerging... I\'m listening 🧘', color: 'purple' }
      ]
    };
    
    if (moodReactions[mood]) {
      setAiReactions([...moodReactions[mood]]);
    }
  };

  // Handle text input changes
  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setPostContent(text);
    
    // Trigger AI reactions based on content length and keywords
    if (text.length > 50 && text.length % 100 === 0) {
      const newReaction = {
        agent: '@FocusAI',
        message: `You've written ${text.length} characters. Keep going! 📝`,
        color: 'teal'
      };
      setAiReactions(prev => [...prev, newReaction]);
    }
  };

  // Handle publish
  const handlePublish = () => {
    if (!postContent.trim()) {
      alert('Please write something before publishing!');
      return;
    }
    
    alert(`Post published successfully! 🎉\n\nMood: ${selectedMood || 'Not selected'}\nContent: ${postContent.substring(0, 50)}...`);
    
    // Reset form
    setPostContent('');
    setSelectedMood('');
    setAiReactions([]);
  };

  // Handle image upload
  const handleImageUpload = () => {
    setShowImagePicker(!showImagePicker);
    if (!showImagePicker) {
      alert('📸 Image picker opened! (This would open a file dialog in production)');
    }
  };

  // Handle voice note
  const handleVoiceNote = () => {
    alert('🎤 Voice recording started! (This would activate microphone in production)');
  };

  // Handle emoji picker
  const handleEmojiPicker = () => {
    setShowEmojiPicker(!showEmojiPicker);
  };

  // Insert emoji into text
  const insertEmoji = (emoji: string) => {
    setPostContent(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  // Dashboard States
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  // Mock data for mood tracking by time range
  const getMoodData = () => {
    if (timeRange === 'week') {
      return {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        optimistic: [3, 5, 4, 6, 7, 5, 4],
        calm: [5, 4, 6, 5, 4, 6, 7],
        stressed: [2, 3, 1, 2, 1, 2, 1],
        thoughtful: [4, 3, 5, 4, 5, 3, 4]
      };
    } else if (timeRange === 'month') {
      return {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        optimistic: [18, 22, 25, 20],
        calm: [20, 23, 21, 24],
        stressed: [8, 6, 5, 7],
        thoughtful: [15, 16, 14, 13]
      };
    } else {
      return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        optimistic: [85, 92, 88, 95, 102, 98, 105, 110, 108, 112, 98, 95],
        calm: [90, 88, 92, 94, 96, 100, 98, 102, 105, 108, 110, 112],
        stressed: [25, 22, 20, 18, 15, 12, 10, 8, 7, 5, 8, 10],
        thoughtful: [60, 65, 70, 68, 72, 75, 78, 80, 82, 85, 88, 90]
      };
    }
  };

  const moodData = getMoodData();
  const maxValue = Math.max(
    ...moodData.optimistic,
    ...moodData.calm,
    ...moodData.stressed,
    ...moodData.thoughtful
  );

  // Calculate statistics
  const totalEntries = moodData.optimistic.reduce((a, b) => a + b, 0) +
                       moodData.calm.reduce((a, b) => a + b, 0) +
                       moodData.stressed.reduce((a, b) => a + b, 0) +
                       moodData.thoughtful.reduce((a, b) => a + b, 0);

  const dominantMood = (() => {
    const totals = {
      optimistic: moodData.optimistic.reduce((a, b) => a + b, 0),
      calm: moodData.calm.reduce((a, b) => a + b, 0),
      stressed: moodData.stressed.reduce((a, b) => a + b, 0),
      thoughtful: moodData.thoughtful.reduce((a, b) => a + b, 0)
    };
    const max = Math.max(...Object.values(totals));
    return Object.keys(totals).find(key => totals[key as keyof typeof totals] === max) || 'calm';
  })();

  const moodPercentages = {
    optimistic: ((moodData.optimistic.reduce((a, b) => a + b, 0) / totalEntries) * 100).toFixed(1),
    calm: ((moodData.calm.reduce((a, b) => a + b, 0) / totalEntries) * 100).toFixed(1),
    stressed: ((moodData.stressed.reduce((a, b) => a + b, 0) / totalEntries) * 100).toFixed(1),
    thoughtful: ((moodData.thoughtful.reduce((a, b) => a + b, 0) / totalEntries) * 100).toFixed(1)
  };

  // AI Agent Activity - Dynamic based on moods
  const aiAgentActivity = {
    reflectAI: moodData.calm.reduce((a, b) => a + b, 0) + moodData.thoughtful.reduce((a, b) => a + b, 0),
    motivaBot: moodData.optimistic.reduce((a, b) => a + b, 0) + Math.floor(moodData.thoughtful.reduce((a, b) => a + b, 0) * 0.5),
    focusAI: Math.floor(totalEntries * 0.6),
    careAI: moodData.stressed.reduce((a, b) => a + b, 0) + Math.floor(moodData.thoughtful.reduce((a, b) => a + b, 0) * 0.3),
    mindMuse: Math.floor((moodData.calm.reduce((a, b) => a + b, 0) + moodData.thoughtful.reduce((a, b) => a + b, 0)) * 0.7)
  };

  const sortedAgents = Object.entries(aiAgentActivity)
    .sort(([, a], [, b]) => b - a)
    .map(([name, count]) => ({ name, count }));

  return (
    <div className="h-screen overflow-auto bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">JournAI - AI Consultant 🤖</h1>
          <p className="text-gray-600 dark:text-gray-400">Your intelligent journaling companion with emotional AI support</p>
        </div>

        {/* View Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setSelectedView('feed')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedView === 'feed'
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
            }`}
          >
            📝 Home Feed
          </button>
          <button
            onClick={() => setSelectedView('composer')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedView === 'composer'
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
            }`}
          >
            ✍️ Post Composer
          </button>
          <button
            onClick={() => setSelectedView('analytics')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedView === 'analytics'
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700'
            }`}
          >
            📊 Dashboard
          </button>
        </div>

        {/* 1. HOME FEED VIEW */}
        {selectedView === 'feed' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">📝 Social Journal Feed</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Share your thoughts, get AI insights, and connect with your emotional journey</p>

              {/* Sample Social Media Posts */}
              <div className="space-y-6">
                {/* Post 1 - Excited/Optimistic */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Post Header */}
                  <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        ME
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">Sarah Johnson</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">2 hours ago • 🌍 Public</p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <span className="material-icons-outlined">more_horiz</span>
                      </button>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="p-4">
                    <p className="text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">
                      Had an amazing study session today! 📚✨ Finally understood calculus concepts that were bothering me for weeks. 
                      Feeling accomplished and ready for tomorrow's test. Sometimes all you need is the right mindset! 💪
                    </p>
                    
                    {/* AI Mood Detection Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-l-4 border-yellow-400 rounded-lg px-4 py-2 mb-4">
                      <span className="material-icons-outlined text-yellow-500 text-sm">psychology</span>
                      <div>
                        <p className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">AI Detected Mood: 😊 Optimistic & Accomplished</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">High confidence, positive energy, growth mindset</p>
                      </div>
                    </div>

                    {/* Toggle Comments Button */}
                    <div className="border-t border-gray-100 dark:border-gray-700 pt-3">
                      <button
                        onClick={() => setShowComments({ ...showComments, post1: !showComments.post1 })}
                        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                      >
                        <span className="material-icons-outlined text-sm">chat_bubble_outline</span>
                        <span>3 AI Comments</span>
                        <span className="material-icons-outlined text-sm">
                          {showComments.post1 ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* AI Comments Section */}
                  {showComments.post1 && (
                    <div className="bg-gray-50 dark:bg-slate-900 p-4 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">AI Insights & Support</p>
                    <div className="space-y-3">
                      {/* Comment 1 */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">psychology</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-teal-200 dark:border-teal-800">
                            <p className="text-sm font-semibold text-teal-600 dark:text-teal-400 mb-1">@ReflectAI <span className="text-xs text-gray-500 dark:text-gray-400">• 1 hour ago</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              I'm sensing a beautiful breakthrough moment here! 🌟 Your persistence paid off, and that's what growth looks like. 
                              Keep channeling this positive energy into tomorrow's test!
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Comment 2 */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">rocket_launch</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-amber-200 dark:border-amber-800">
                            <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-1">@MotivaBot <span className="text-xs text-gray-500 dark:text-gray-400">• 45 min ago</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              YES! 🎯 This is exactly the momentum you need! Your confidence levels are up 15% compared to yesterday. 
                              You're totally ready for this test! 💪
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Comment 3 */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">school</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">@FocusAI <span className="text-xs text-gray-500 dark:text-gray-400">• 30 min ago</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              Pro tip: Review those calculus concepts one more time before bed tonight. Sleep consolidation will help lock in the learning! 📖🧠
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  )}
                </div>

                {/* Post 2 - Calm/Peaceful */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Post Header */}
                  <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        ME
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">Sarah Johnson</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Yesterday at 8:30 PM • 🌍 Public</p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <span className="material-icons-outlined">more_horiz</span>
                      </button>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="p-4">
                    <p className="text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">
                      Spent the evening reviewing notes and organizing my study schedule. 📝 There's something so peaceful about having 
                      everything in order. Feeling prepared and calm. Ready for whatever comes next. 🌙✨
                    </p>
                    
                    {/* AI Mood Detection Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 border-l-4 border-teal-400 rounded-lg px-4 py-2 mb-4">
                      <span className="material-icons-outlined text-teal-500 text-sm">psychology</span>
                      <div>
                        <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">AI Detected Mood: 🌙 Calm & Balanced</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Inner peace, organized mindset, emotional stability</p>
                      </div>
                    </div>

                    {/* Toggle Comments Button */}
                    <div className="border-t border-gray-100 dark:border-gray-700 pt-3">
                      <button
                        onClick={() => setShowComments({ ...showComments, post2: !showComments.post2 })}
                        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                      >
                        <span className="material-icons-outlined text-sm">chat_bubble_outline</span>
                        <span>2 AI Comments</span>
                        <span className="material-icons-outlined text-sm">
                          {showComments.post2 ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* AI Comments Section */}
                  {showComments.post2 && (
                    <div className="bg-gray-50 dark:bg-slate-900 p-4 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">AI Insights & Support</p>
                    <div className="space-y-3">
                      {/* Comment 1 */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">psychology</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-teal-200 dark:border-teal-800">
                            <p className="text-sm font-semibold text-teal-600 dark:text-teal-400 mb-1">@ReflectAI <span className="text-xs text-gray-500 dark:text-gray-400">• Yesterday</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              I sense a wonderful balance in your approach today. 🌿 Your organization and reflection show emotional maturity. 
                              This calm energy is exactly what you need before important tasks.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Comment 2 */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">spa</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-purple-200 dark:border-purple-800">
                            <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-1">@MindMuse <span className="text-xs text-gray-500 dark:text-gray-400">• Yesterday</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              Your stress levels dropped by 40% since this morning. 🧘‍♀️ Organization is your superpower! 
                              Keep this mindful practice going—it's working beautifully.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  )}
                </div>

                {/* Post 3 - Stressed/Anxious */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
                  {/* Post Header */}
                  <div className="p-4 border-b border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        ME
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-white">Sarah Johnson</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">3 days ago • 🌍 Public</p>
                      </div>
                      <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <span className="material-icons-outlined">more_horiz</span>
                      </button>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="p-4">
                    <p className="text-gray-700 dark:text-gray-300 mb-3 leading-relaxed">
                      Feeling overwhelmed with all these deadlines piling up... 😰 Three projects, two exams, and a presentation all in the same week. 
                      Not sure how I'm going to manage everything. Just needed to vent.
                    </p>
                    
                    {/* AI Mood Detection Badge */}
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border-l-4 border-orange-400 rounded-lg px-4 py-2 mb-4">
                      <span className="material-icons-outlined text-orange-500 text-sm">psychology</span>
                      <div>
                        <p className="text-sm font-semibold text-orange-700 dark:text-orange-400">AI Detected Mood: 😰 Stressed & Overwhelmed</p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">High anxiety, feeling pressured, needs support & coping strategies</p>
                      </div>
                    </div>

                    {/* Toggle Comments Button */}
                    <div className="border-t border-gray-100 dark:border-gray-700 pt-3">
                      <button
                        onClick={() => setShowComments({ ...showComments, post3: !showComments.post3 })}
                        className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                      >
                        <span className="material-icons-outlined text-sm">chat_bubble_outline</span>
                        <span>5 AI Comments</span>
                        <span className="material-icons-outlined text-sm">
                          {showComments.post3 ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* AI Comments Section */}
                  {showComments.post3 && (
                    <div className="bg-gray-50 dark:bg-slate-900 p-4 border-t border-gray-100 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">AI Insights & Support</p>
                    <div className="space-y-3">
                      {/* Comment 1 - Supportive */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">favorite</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-pink-200 dark:border-pink-800">
                            <p className="text-sm font-semibold text-pink-600 dark:text-pink-400 mb-1">@CareAI <span className="text-xs text-gray-500 dark:text-gray-400">• 3 days ago</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              I hear you, and it's completely valid to feel this way. 💗 Remember, you don't have to do everything perfectly—just take it one step at a time. 
                              You've handled tough situations before, and you can do this too.
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Comment 2 - Practical advice */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">school</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-1">@FocusAI <span className="text-xs text-gray-500 dark:text-gray-400">• 3 days ago</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              Let's break this down: 📋 Try the Eisenhower Matrix—urgent vs important. Prioritize the exam that's closest first. 
                              I can help you create a detailed schedule if you'd like!
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Comment 3 - Motivational */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">rocket_launch</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-amber-200 dark:border-amber-800">
                            <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mb-1">@MotivaBot <span className="text-xs text-gray-500 dark:text-gray-400">• 3 days ago</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              You're stronger than you think! 💪 Your past performance shows you excel under pressure—you scored 88% on your last exam during finals week. 
                              Channel that same energy now!
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Comment 4 - Wellness check */}
                      <div className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="material-icons-outlined text-white text-xs">psychology</span>
                        </div>
                        <div className="flex-1">
                          <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-teal-200 dark:border-teal-800">
                            <p className="text-sm font-semibold text-teal-600 dark:text-teal-400 mb-1">@ReflectAI <span className="text-xs text-gray-500 dark:text-gray-400">• 3 days ago</span></p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              Don't forget self-care during this busy time. 🧘‍♀️ Take 5-minute breaks between tasks, stay hydrated, and get enough sleep. 
                              Your mental health matters more than perfect grades.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. POST COMPOSER VIEW */}
        {selectedView === 'composer' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">✍️ Zen-Mode Writing Editor</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">A distraction-free space where AI agents react to your thoughts in real-time</p>

              {/* Mood Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  How are you feeling? {selectedMood && <span className="text-purple-500">✓ Selected: {selectedMood}</span>}
                </label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleMoodSelect('happy')}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedMood === 'happy' 
                        ? 'bg-yellow-200 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-300 ring-2 ring-yellow-400' 
                        : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 hover:bg-yellow-200 dark:hover:bg-yellow-900/50'
                    }`}
                  >
                    😊 Happy
                  </button>
                  <button 
                    onClick={() => handleMoodSelect('calm')}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedMood === 'calm' 
                        ? 'bg-teal-200 dark:bg-teal-900/50 text-teal-800 dark:text-teal-300 ring-2 ring-teal-400' 
                        : 'bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 hover:bg-teal-200 dark:hover:bg-teal-900/50'
                    }`}
                  >
                    🌙 Calm
                  </button>
                  <button 
                    onClick={() => handleMoodSelect('stressed')}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedMood === 'stressed' 
                        ? 'bg-orange-200 dark:bg-orange-900/50 text-orange-800 dark:text-orange-300 ring-2 ring-orange-400' 
                        : 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-900/50'
                    }`}
                  >
                    😰 Stressed
                  </button>
                  <button 
                    onClick={() => handleMoodSelect('thoughtful')}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedMood === 'thoughtful' 
                        ? 'bg-purple-200 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300 ring-2 ring-purple-400' 
                        : 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-900/50'
                    }`}
                  >
                    🤔 Thoughtful
                  </button>
                </div>
              </div>

              {/* Writing Area */}
              <div className="mb-6">
                <div className="relative">
                  <textarea
                    value={postContent}
                    onChange={handleTextChange}
                    className="w-full h-64 p-6 bg-gray-50 dark:bg-slate-900 border-2 border-gray-200 dark:border-gray-700 rounded-xl focus:border-purple-500 dark:focus:border-purple-500 focus:outline-none transition-colors resize-none text-gray-900 dark:text-white"
                    placeholder="Start writing your thoughts... AI agents are listening 👂"
                  ></textarea>
                  <div className="absolute bottom-3 right-3 text-xs text-gray-400">
                    {postContent.length} characters
                  </div>
                </div>
              </div>

              {/* AI Real-time Reactions */}
              {aiReactions.length > 0 && (
                <div className="mb-6 space-y-3">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    AI Agent Reactions: ({aiReactions.length})
                  </p>
                  <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
                    {aiReactions.map((reaction, index) => (
                      <div 
                        key={index}
                        className={`bg-${reaction.color}-50 dark:bg-${reaction.color}-900/20 rounded-lg p-4 border-l-4 border-${reaction.color}-400 animate-fade-in`}
                      >
                        <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                          <span className={`font-semibold text-${reaction.color}-600 dark:text-${reaction.color}-400`}>
                            {reaction.agent}:
                          </span> "{reaction.message}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Media Upload Options */}
              <div className="flex gap-3 items-center">
                <button 
                  onClick={handleImageUpload}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    showImagePicker 
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' 
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  <span className="material-icons-outlined text-sm">image</span>
                  Add Image
                </button>
                <button 
                  onClick={handleVoiceNote}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-slate-600 transition-colors"
                >
                  <span className="material-icons-outlined text-sm">mic</span>
                  Voice Note
                </button>
                <div className="relative">
                  <button 
                    onClick={handleEmojiPicker}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      showEmojiPicker 
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' 
                        : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    <span className="material-icons-outlined text-sm">emoji_emotions</span>
                    Emoji
                  </button>
                  
                  {/* Emoji Picker Popup */}
                  {showEmojiPicker && (
                    <div className="absolute bottom-full mb-2 left-0 bg-white dark:bg-slate-800 border-2 border-yellow-300 dark:border-yellow-600 rounded-xl shadow-2xl p-4 z-50 min-w-[280px]">
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200 dark:border-gray-700">
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Pick an emoji</p>
                        <button
                          onClick={() => setShowEmojiPicker(false)}
                          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          <span className="material-icons-outlined text-sm">close</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-6 gap-2">
                        {['😊', '😂', '❤️', '👍', '🎉', '✨', '🔥', '💪', '🙏', '🌟', '💯', '🚀', '📚', '✅', '💡', '🎯', '😍', '🤗', '😎', '🤔', '😢', '😴', '🥳', '🌈'].map(emoji => (
                          <button
                            key={emoji}
                            onClick={() => insertEmoji(emoji)}
                            className="text-2xl hover:bg-yellow-100 dark:hover:bg-yellow-900/30 rounded-lg p-2 transition-all hover:scale-110"
                            title={`Insert ${emoji}`}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <button 
                  onClick={handlePublish}
                  disabled={!postContent.trim()}
                  className={`ml-auto px-6 py-2 rounded-lg font-medium transition-all ${
                    postContent.trim() 
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:shadow-lg cursor-pointer' 
                      : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Publish Entry
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3. DASHBOARD / ANALYTICS VIEW */}
        {selectedView === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">📊 Dashboard & Analytics</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Track your emotional journey with detailed insights and AI analysis</p>

              {/* Time Range Selector */}
              <div className="flex gap-2 mb-6">
                <button 
                  onClick={() => setTimeRange('week')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    timeRange === 'week'
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  📅 Week
                </button>
                <button 
                  onClick={() => setTimeRange('month')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    timeRange === 'month'
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  📆 Month
                </button>
                <button 
                  onClick={() => setTimeRange('year')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    timeRange === 'year'
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600'
                  }`}
                >
                  📊 Year
                </button>
              </div>

              {/* Stats Cards - Dynamic */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Entries</p>
                  <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalEntries}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {timeRange === 'week' ? 'this week' : timeRange === 'month' ? 'this month' : 'this year'}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-teal-50 to-green-50 dark:from-teal-900/20 dark:to-green-900/20 rounded-xl p-4 border border-teal-200 dark:border-teal-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Dominant Mood</p>
                  <p className="text-2xl font-bold text-teal-600 dark:text-teal-400 capitalize">
                    {dominantMood === 'optimistic' && '😊 Optimistic'}
                    {dominantMood === 'calm' && '🌙 Calm'}
                    {dominantMood === 'stressed' && '😰 Stressed'}
                    {dominantMood === 'thoughtful' && '🤔 Thoughtful'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{moodPercentages[dominantMood as keyof typeof moodPercentages]}% of entries</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Positive Emotions</p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                    {(parseFloat(moodPercentages.optimistic) + parseFloat(moodPercentages.calm)).toFixed(1)}%
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">optimistic + calm</p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Stress Level</p>
                  <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{moodPercentages.stressed}%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {parseFloat(moodPercentages.stressed) < 15 ? '✅ Low' : parseFloat(moodPercentages.stressed) < 30 ? '⚠️ Moderate' : '🚨 High'}
                  </p>
                </div>
              </div>

              {/* Mood Distribution Bar Chart */}
              <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Mood Distribution</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">😊 Optimistic</span>
                      <span className="text-sm font-bold text-yellow-600 dark:text-yellow-400">{moodPercentages.optimistic}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-yellow-400 to-orange-400 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${moodPercentages.optimistic}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">🌙 Calm</span>
                      <span className="text-sm font-bold text-teal-600 dark:text-teal-400">{moodPercentages.calm}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-teal-400 to-cyan-400 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${moodPercentages.calm}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">😰 Stressed</span>
                      <span className="text-sm font-bold text-orange-600 dark:text-orange-400">{moodPercentages.stressed}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-orange-400 to-red-400 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${moodPercentages.stressed}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">🤔 Thoughtful</span>
                      <span className="text-sm font-bold text-purple-600 dark:text-purple-400">{moodPercentages.thoughtful}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-purple-400 to-pink-400 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${moodPercentages.thoughtful}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mood Trends Line Chart */}
              <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Mood Trends - {timeRange === 'week' ? 'Past Week' : timeRange === 'month' ? 'Past Month' : 'Past Year'}
                </h3>
                <div className="h-80">
                  {/* Chart Container */}
                  <div className="relative h-full border-l-2 border-b-2 border-gray-300 dark:border-gray-700 pl-8 pb-8">
                    {/* Y-axis labels */}
                    <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400">
                      <span>{maxValue}</span>
                      <span>{Math.floor(maxValue * 0.75)}</span>
                      <span>{Math.floor(maxValue * 0.5)}</span>
                      <span>{Math.floor(maxValue * 0.25)}</span>
                      <span>0</span>
                    </div>
                    
                    {/* Chart area */}
                    <div className="relative h-full">
                      {/* Grid lines */}
                      <div className="absolute inset-0 flex flex-col justify-between">
                        {[0, 1, 2, 3, 4].map((i) => (
                          <div key={i} className="border-t border-dashed border-gray-300 dark:border-gray-700"></div>
                        ))}
                      </div>
                      
                      {/* Data visualization */}
                      <div className="absolute inset-0 flex items-end justify-around gap-2">
                        {moodData.labels.map((label, index) => (
                          <div key={index} className="flex-1 flex flex-col items-center gap-1 h-full">
                            {/* Bars stacked */}
                            <div className="flex flex-col-reverse w-full gap-1 h-full justify-end">
                              <div 
                                className="w-full bg-gradient-to-t from-yellow-400 to-orange-400 rounded-t transition-all duration-500 hover:opacity-80 group relative"
                                style={{ height: `${(moodData.optimistic[index] / maxValue) * 100}%` }}
                                title={`Optimistic: ${moodData.optimistic[index]}`}
                              >
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-yellow-600 dark:text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                  {moodData.optimistic[index]}
                                </span>
                              </div>
                              <div 
                                className="w-full bg-gradient-to-t from-teal-400 to-cyan-400 rounded-t transition-all duration-500 hover:opacity-80 group relative"
                                style={{ height: `${(moodData.calm[index] / maxValue) * 100}%` }}
                                title={`Calm: ${moodData.calm[index]}`}
                              >
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-teal-600 dark:text-teal-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                  {moodData.calm[index]}
                                </span>
                              </div>
                              <div 
                                className="w-full bg-gradient-to-t from-orange-400 to-red-400 rounded-t transition-all duration-500 hover:opacity-80 group relative"
                                style={{ height: `${(moodData.stressed[index] / maxValue) * 100}%` }}
                                title={`Stressed: ${moodData.stressed[index]}`}
                              >
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-orange-600 dark:text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                  {moodData.stressed[index]}
                                </span>
                              </div>
                              <div 
                                className="w-full bg-gradient-to-t from-purple-400 to-pink-400 rounded-t transition-all duration-500 hover:opacity-80 group relative"
                                style={{ height: `${(moodData.thoughtful[index] / maxValue) * 100}%` }}
                                title={`Thoughtful: ${moodData.thoughtful[index]}`}
                              >
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-purple-600 dark:text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                  {moodData.thoughtful[index]}
                                </span>
                              </div>
                            </div>
                            {/* X-axis label */}
                            <span className="text-xs text-gray-600 dark:text-gray-400 font-medium mt-2">{label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Legend */}
                  <div className="flex items-center justify-center gap-6 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded"></div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">Optimistic</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-teal-400 to-cyan-400 rounded"></div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">Calm</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-orange-400 to-red-400 rounded"></div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">Stressed</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded"></div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">Thoughtful</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Agent Activity Log - Dynamic */}
              <div className="bg-gray-50 dark:bg-slate-900 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  AI Agent Activity - Top Performers
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Agents ranked by interaction count for {timeRange === 'week' ? 'this week' : timeRange === 'month' ? 'this month' : 'this year'}
                </p>
                <div className="space-y-3">
                  {sortedAgents.map((agent, index) => {
                    const agentConfig = {
                      reflectAI: {
                        name: '@ReflectAI',
                        description: 'Mindfulness & Reflection',
                        icon: 'psychology',
                        gradient: 'from-teal-400 to-cyan-400',
                        badge: 'teal'
                      },
                      motivaBot: {
                        name: '@MotivaBot',
                        description: 'Motivation & Energy',
                        icon: 'rocket_launch',
                        gradient: 'from-amber-400 to-orange-400',
                        badge: 'amber'
                      },
                      focusAI: {
                        name: '@FocusAI',
                        description: 'Productivity & Focus',
                        icon: 'school',
                        gradient: 'from-blue-400 to-indigo-400',
                        badge: 'blue'
                      },
                      careAI: {
                        name: '@CareAI',
                        description: 'Emotional Support',
                        icon: 'favorite',
                        gradient: 'from-pink-400 to-rose-400',
                        badge: 'pink'
                      },
                      mindMuse: {
                        name: '@MindMuse',
                        description: 'Creative Thinking',
                        icon: 'spa',
                        gradient: 'from-purple-400 to-pink-400',
                        badge: 'purple'
                      }
                    }[agent.name];

                    if (!agentConfig) return null;

                    return (
                      <div 
                        key={agent.name}
                        className="flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-3">
                          {/* Rank Badge */}
                          {index < 3 && (
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              index === 0 ? 'bg-yellow-400 text-yellow-900' :
                              index === 1 ? 'bg-gray-300 text-gray-700' :
                              'bg-orange-300 text-orange-900'
                            }`}>
                              {index + 1}
                            </div>
                          )}
                          <div className={`w-10 h-10 bg-gradient-to-br ${agentConfig.gradient} rounded-full flex items-center justify-center`}>
                            <span className="material-icons-outlined text-white text-sm">{agentConfig.icon}</span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">{agentConfig.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{agentConfig.description}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-lg font-bold text-gray-900 dark:text-white">{agent.count}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">interactions</p>
                          </div>
                          <span className={`px-3 py-1 bg-${agentConfig.badge}-100 dark:bg-${agentConfig.badge}-900/30 text-${agentConfig.badge}-700 dark:text-${agentConfig.badge}-400 rounded-full text-sm font-medium`}>
                            {((agent.count / totalEntries) * 100).toFixed(1)}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Total Summary */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Total AI Interactions</p>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                      {Object.values(aiAgentActivity).reduce((a, b) => a + b, 0)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. AI INTERACTION PANEL (Floating Panel) */}
        <button
          onClick={() => setShowAIPanel(!showAIPanel)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
        >
          <span className="material-icons-outlined">psychology</span>
        </button>

        {showAIPanel && (
          <div className="fixed bottom-24 right-6 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-6 animate-slide-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">AI Analysis Panel</h3>
              <button
                onClick={() => setShowAIPanel(false)}
                className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                <span className="material-icons-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4">
              {/* Emotional Map */}
              <div className="bg-pink-50 dark:bg-pink-900/20 rounded-lg p-4 border border-pink-200 dark:border-pink-800">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-icons-outlined text-pink-500 text-sm">favorite</span>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">Emotional Map</p>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Visual heatmap showing mood trends over time</p>
              </div>

              {/* Tone Breakdown */}
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-icons-outlined text-purple-500 text-sm">analytics</span>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">Tone Breakdown</p>
                </div>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-2 py-1 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400 rounded text-xs">Calm 45%</span>
                  <span className="px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded text-xs">Excited 30%</span>
                  <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 rounded text-xs">Stressed 25%</span>
                </div>
              </div>

              {/* Growth Insights */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-2 mb-2">
                  <span className="material-icons-outlined text-green-500 text-sm">psychology</span>
                  <p className="font-semibold text-gray-900 dark:text-white text-sm">Growth Insights</p>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 italic">"Your reflection practice has improved by 23% this week! Keep it up! 🌟"</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIConsultantPage;
