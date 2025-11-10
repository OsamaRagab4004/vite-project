import React, { useState } from 'react';

const RoomAIJournal: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'feed' | 'composer' | 'analytics'>('feed');
  const [showComments, setShowComments] = useState<{ [key: string]: boolean }>({
    post1: false,
    post2: false,
    post3: false,
  });
  
  // Post Composer States
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [postContent, setPostContent] = useState<string>('');
  const [aiReactions, setAiReactions] = useState<Array<{ agent: string; message: string; color: string }>>([]);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Dashboard States
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  // Handle mood selection
  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    const moodReactions: { [key: string]: { agent: string; message: string; color: string }[] } = {
      happy: [
        { agent: '@RoomMotivaBot', message: 'Great energy for our room! ☀️', color: 'amber' }
      ],
      calm: [
        { agent: '@RoomMindMuse', message: 'Perfect mindset for room collaboration 🌙', color: 'blue' }
      ],
      stressed: [
        { agent: '@RoomCareAI', message: 'Room members are here to support you 💗', color: 'pink' }
      ],
      thoughtful: [
        { agent: '@RoomReflectAI', message: 'Deep thoughts for room discussions 🧘', color: 'purple' }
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
    
    if (text.length > 50 && text.length % 100 === 0) {
      const newReaction = {
        agent: '@RoomFocusAI',
        message: `${text.length} characters shared with room! 📝`,
        color: 'teal'
      };
      setAiReactions(prev => [...prev, newReaction]);
    }
  };

  // Handle publish
  const handlePublish = () => {
    if (!postContent.trim()) {
      alert('Please write something before sharing with the room!');
      return;
    }
    
    alert(`Journal entry shared with room members! 🎉\n\nMood: ${selectedMood || 'Not selected'}\nContent: ${postContent.substring(0, 50)}...`);
    
    // Reset form
    setPostContent('');
    setSelectedMood('');
    setAiReactions([]);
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

  // Mock data for mood tracking by time range
  const getMoodData = () => {
    if (timeRange === 'week') {
      return {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        optimistic: [2, 3, 2, 4, 5, 3, 2],
        calm: [3, 2, 4, 3, 2, 4, 5],
        stressed: [1, 2, 1, 1, 0, 1, 1],
        thoughtful: [2, 1, 3, 2, 3, 1, 2]
      };
    } else if (timeRange === 'month') {
      return {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        optimistic: [12, 15, 18, 14],
        calm: [14, 16, 15, 17],
        stressed: [5, 4, 3, 5],
        thoughtful: [8, 9, 7, 8]
      };
    } else {
      return {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        optimistic: [45, 52, 48, 55, 62, 58, 65, 70, 68, 72, 58, 55],
        calm: [50, 48, 52, 54, 56, 60, 58, 62, 65, 68, 70, 72],
        stressed: [15, 12, 10, 8, 5, 2, 0, 3, 2, 0, 3, 5],
        thoughtful: [30, 35, 40, 38, 42, 45, 48, 50, 52, 55, 58, 60]
      };
    }
  };

  const moodData = getMoodData();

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

  return (
    <div className="h-full overflow-auto bg-slate-50 dark:bg-slate-900">
      <div className="p-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Room AI Journal 📝</h1>
          <p className="text-slate-600 dark:text-slate-400">Share your thoughts and emotions with room members through AI-assisted journaling</p>
        </div>

        {/* View Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setSelectedView('feed')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedView === 'feed'
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            📝 Room Feed
          </button>
          <button
            onClick={() => setSelectedView('composer')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedView === 'composer'
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            ✍️ Write Entry
          </button>
          <button
            onClick={() => setSelectedView('analytics')}
            className={`px-6 py-3 rounded-lg font-medium transition-all ${
              selectedView === 'analytics'
                ? 'bg-primary text-white shadow-lg'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
            }`}
          >
            📊 Insights
          </button>
        </div>

        {/* ROOM FEED VIEW */}
        {selectedView === 'feed' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">📝 Room Journal Feed</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Shared thoughts and reflections from room members</p>

              {/* Sample Room Journal Posts */}
              <div className="space-y-6">
                {/* Post 1 - Room Member Entry */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        YU
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 dark:text-white">You</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">2 hours ago • 🏠 Room Only</p>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                        <span className="material-icons-outlined">more_horiz</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="text-slate-700 dark:text-slate-300 mb-3 leading-relaxed">
                      Working on the room project today feels really fulfilling! 📚✨ Our collaboration is getting stronger, 
                      and I can see how everyone's contributions are making a difference. Excited about our next milestone! 💪
                    </p>
                    
                    {/* AI Mood Detection Badge */}
                    <div className="inline-flex items-center gap-2 bg-primary/5 dark:bg-primary/10 border-l-4 border-primary rounded-lg px-4 py-2 mb-4">
                      <span className="material-icons-outlined text-primary text-sm">psychology</span>
                      <div>
                        <p className="text-sm font-semibold text-primary">AI Detected Mood: 😊 Optimistic & Collaborative</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">Team spirit, positive energy, growth mindset</p>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-700 pt-3">
                      <button
                        onClick={() => setShowComments({ ...showComments, post1: !showComments.post1 })}
                        className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
                      >
                        <span className="material-icons-outlined text-sm">chat_bubble_outline</span>
                        <span>3 Room AI Comments</span>
                        <span className="material-icons-outlined text-sm">
                          {showComments.post1 ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {showComments.post1 && (
                    <div className="bg-slate-50 dark:bg-slate-900 p-4 border-t border-slate-100 dark:border-slate-700">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Room AI Insights & Support</p>
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="material-icons-outlined text-white text-xs">psychology</span>
                          </div>
                          <div className="flex-1">
                            <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-teal-200 dark:border-teal-800">
                              <p className="text-xs font-medium text-teal-700 dark:text-teal-400 mb-1">@RoomReflectAI</p>
                              <p className="text-sm text-slate-700 dark:text-slate-300">Your collaborative spirit is inspiring the whole room! This positive energy creates a ripple effect. 🌊</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-400 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="material-icons-outlined text-white text-xs">rocket_launch</span>
                          </div>
                          <div className="flex-1">
                            <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-amber-200 dark:border-amber-800">
                              <p className="text-xs font-medium text-amber-700 dark:text-amber-400 mb-1">@RoomMotivaBot</p>
                              <p className="text-sm text-slate-700 dark:text-slate-300">Keep that momentum going! Your enthusiasm motivates everyone in the room. 🚀</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Post 2 - Another Room Member */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        SC
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-slate-900 dark:text-white">Sarah Chen</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">Yesterday • 🏠 Room Only</p>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                        <span className="material-icons-outlined">more_horiz</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="text-slate-700 dark:text-slate-300 mb-3 leading-relaxed">
                      Reflecting on our room discussions today. 🌙 There's something powerful about sharing thoughts in this space. 
                      Feeling grateful for this collaborative environment we've built together.
                    </p>
                    
                    <div className="inline-flex items-center gap-2 bg-teal-50 dark:bg-teal-900/20 border-l-4 border-teal-400 rounded-lg px-4 py-2 mb-4">
                      <span className="material-icons-outlined text-teal-500 text-sm">psychology</span>
                      <div>
                        <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">AI Detected Mood: 🌙 Grateful & Reflective</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400">Appreciation, mindfulness, community connection</p>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-700 pt-3">
                      <button
                        onClick={() => setShowComments({ ...showComments, post2: !showComments.post2 })}
                        className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
                      >
                        <span className="material-icons-outlined text-sm">chat_bubble_outline</span>
                        <span>2 Room AI Comments</span>
                        <span className="material-icons-outlined text-sm">
                          {showComments.post2 ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {showComments.post2 && (
                    <div className="bg-slate-50 dark:bg-slate-900 p-4 border-t border-slate-100 dark:border-slate-700">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Room AI Insights & Support</p>
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="material-icons-outlined text-white text-xs">spa</span>
                          </div>
                          <div className="flex-1">
                            <div className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-purple-200 dark:border-purple-800">
                              <p className="text-xs font-medium text-purple-700 dark:text-purple-400 mb-1">@RoomMindMuse</p>
                              <p className="text-sm text-slate-700 dark:text-slate-300">Gratitude strengthens room bonds. Your reflection inspires deeper connections! 🧘‍♀️</p>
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

        {/* POST COMPOSER VIEW */}
        {selectedView === 'composer' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">✍️ Share with Room</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Express your thoughts and get AI insights to share with room members</p>

              {/* Mood Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  How are you feeling? {selectedMood && <span className="text-primary">✓ Selected: {selectedMood}</span>}
                </label>
                <div className="flex gap-2 flex-wrap">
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
                    className="w-full h-64 p-6 bg-slate-50 dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-700 rounded-xl focus:border-primary focus:outline-none transition-colors resize-none text-slate-900 dark:text-white"
                    placeholder="Share your thoughts with room members... AI agents are ready to provide insights 👂"
                  ></textarea>
                  <div className="absolute bottom-3 right-3 text-xs text-slate-400">
                    {postContent.length} characters
                  </div>
                </div>
              </div>

              {/* AI Real-time Reactions */}
              {aiReactions.length > 0 && (
                <div className="mb-6 space-y-3">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Room AI Reactions: ({aiReactions.length})
                  </p>
                  <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
                    {aiReactions.map((reaction, index) => (
                      <div 
                        key={index}
                        className="bg-primary/5 dark:bg-primary/10 rounded-lg p-4 border-l-4 border-primary animate-fade-in"
                      >
                        <p className="text-sm text-slate-700 dark:text-slate-300 italic">
                          <span className="font-semibold text-primary">
                            {reaction.agent}:
                          </span> "{reaction.message}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-3 items-center">
                <div className="relative">
                  <button 
                    onClick={handleEmojiPicker}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                      showEmojiPicker 
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' 
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                    }`}
                  >
                    <span className="material-icons-outlined text-sm">emoji_emotions</span>
                    Emoji
                  </button>
                  
                  {showEmojiPicker && (
                    <div className="absolute bottom-full mb-2 left-0 bg-white dark:bg-slate-800 border-2 border-yellow-300 dark:border-yellow-600 rounded-xl shadow-2xl p-4 z-50 min-w-[280px]">
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200 dark:border-slate-700">
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Pick an emoji</p>
                        <button
                          onClick={() => setShowEmojiPicker(false)}
                          className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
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
                      ? 'bg-primary hover:bg-primary/90 text-white hover:shadow-lg cursor-pointer' 
                      : 'bg-slate-300 dark:bg-slate-700 text-slate-500 dark:text-slate-500 cursor-not-allowed'
                  }`}
                >
                  Share with Room
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ANALYTICS VIEW */}
        {selectedView === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">📊 Room Journal Analytics</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">Track your emotional journey within the room context</p>

              {/* Time Range Selector */}
              <div className="flex gap-2 mb-6">
                <button 
                  onClick={() => setTimeRange('week')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    timeRange === 'week'
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  📅 Week
                </button>
                <button 
                  onClick={() => setTimeRange('month')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    timeRange === 'month'
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  📆 Month
                </button>
                <button 
                  onClick={() => setTimeRange('year')}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    timeRange === 'year'
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                  }`}
                >
                  📊 Year
                </button>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-gradient-to-br from-primary/10 to-primary/20 dark:from-primary/20 dark:to-primary/30 rounded-xl p-4 border border-primary/20 dark:border-primary/30">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Room Entries</p>
                  <p className="text-3xl font-bold text-primary">{totalEntries}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {timeRange === 'week' ? 'this week' : timeRange === 'month' ? 'this month' : 'this year'}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-teal-50 to-green-50 dark:from-teal-900/20 dark:to-green-900/20 rounded-xl p-4 border border-teal-200 dark:border-teal-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Dominant Mood</p>
                  <p className="text-2xl font-bold text-teal-600 dark:text-teal-400 capitalize">
                    {dominantMood === 'optimistic' && '😊 Optimistic'}
                    {dominantMood === 'calm' && '🌙 Calm'}
                    {dominantMood === 'stressed' && '😰 Stressed'}
                    {dominantMood === 'thoughtful' && '🤔 Thoughtful'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{moodPercentages[dominantMood as keyof typeof moodPercentages]}% of entries</p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-4 border border-purple-200 dark:border-purple-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Positive Emotions</p>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                    {(parseFloat(moodPercentages.optimistic) + parseFloat(moodPercentages.calm)).toFixed(1)}%
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">optimistic + calm</p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-xl p-4 border border-amber-200 dark:border-amber-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Room Support Level</p>
                  <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">{moodPercentages.stressed}%</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {parseFloat(moodPercentages.stressed) < 15 ? '✅ Low stress' : parseFloat(moodPercentages.stressed) < 30 ? '⚠️ Moderate' : '🚨 High support needed'}
                  </p>
                </div>
              </div>

              {/* Mood Distribution */}
              <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Room Mood Distribution</h3>
                <div className="space-y-4">
                  {[
                    { key: 'optimistic', label: '😊 Optimistic', color: 'yellow' },
                    { key: 'calm', label: '🌙 Calm', color: 'teal' },
                    { key: 'stressed', label: '😰 Stressed', color: 'orange' },
                    { key: 'thoughtful', label: '🤔 Thoughtful', color: 'purple' }
                  ].map(mood => (
                    <div key={mood.key}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{mood.label}</span>
                        <span className={`text-sm font-bold text-${mood.color}-600 dark:text-${mood.color}-400`}>
                          {moodPercentages[mood.key as keyof typeof moodPercentages]}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                        <div 
                          className={`bg-gradient-to-r from-${mood.color}-400 to-${mood.color}-500 h-3 rounded-full transition-all duration-500`}
                          style={{ width: `${moodPercentages[mood.key as keyof typeof moodPercentages]}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Room AI Insights */}
              <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                  Room AI Insights
                </h3>
                <div className="space-y-3">
                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-icons-outlined text-primary text-sm">psychology</span>
                      <p className="font-semibold text-slate-900 dark:text-white text-sm">Room Emotional Climate</p>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      The room maintains a positive collaborative atmosphere with {(parseFloat(moodPercentages.optimistic) + parseFloat(moodPercentages.calm)).toFixed(0)}% positive emotions.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-teal-200 dark:border-teal-700">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-icons-outlined text-teal-500 text-sm">groups</span>
                      <p className="font-semibold text-slate-900 dark:text-white text-sm">Collaboration Health</p>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Strong team dynamics observed. Members actively support each other through challenges.
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-amber-200 dark:border-amber-700">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="material-icons-outlined text-amber-500 text-sm">trending_up</span>
                      <p className="font-semibold text-slate-900 dark:text-white text-sm">Growth Opportunity</p>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Consider scheduling more reflective activities during high-stress periods to maintain room harmony.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoomAIJournal;