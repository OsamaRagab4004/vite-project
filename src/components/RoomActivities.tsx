import React, { useState } from 'react';

interface RoomMember {
  id: string;
  name: string;
  avatar: string;
  role: 'admin' | 'moderator' | 'member';
  isOnline: boolean;
}

interface Activity {
  id: string;
  memberId: string;
  memberName: string;
  memberAvatar: string;
  type: 'post' | 'comment' | 'file' | 'subject' | 'chat' | 'journal' | 'review' | 'join' | 'leave';
  action: string;
  details: string;
  timestamp: Date;
  targetId?: string;
  targetTitle?: string;
  metadata?: {
    fileSize?: string;
    fileType?: string;
    score?: number;
    duration?: number;
    reactions?: number;
    replies?: number;
  };
}

const RoomActivities: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'timeline' | 'members' | 'analytics'>('timeline');
  const [filterPeriod, setFilterPeriod] = useState<'day' | 'week' | 'month'>('day');
  const [selectedMember, setSelectedMember] = useState<string>('all');
  const [selectedActivityType, setSelectedActivityType] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Sample room members
  const roomMembers: RoomMember[] = [
    { id: '1', name: 'Alice Johnson', avatar: '👩‍💼', role: 'admin', isOnline: true },
    { id: '2', name: 'Bob Smith', avatar: '👨‍💻', role: 'moderator', isOnline: true },
    { id: '3', name: 'Carol Davis', avatar: '👩‍🔬', role: 'member', isOnline: false },
    { id: '4', name: 'David Wilson', avatar: '👨‍🎓', role: 'member', isOnline: true },
    { id: '5', name: 'Eva Chen', avatar: '👩‍🎨', role: 'member', isOnline: false }
  ];

  // Sample activities data
  const [activities] = useState<Activity[]>([
    {
      id: '1',
      memberId: '1',
      memberName: 'Alice Johnson',
      memberAvatar: '👩‍💼',
      type: 'post',
      action: 'created a new post',
      details: 'Shared insights about React optimization techniques',
      timestamp: new Date('2025-11-03T09:30:00'),
      targetTitle: 'React Performance Best Practices',
      metadata: { reactions: 12, replies: 5 }
    },
    {
      id: '2',
      memberId: '2',
      memberName: 'Bob Smith',
      memberAvatar: '👨‍💻',
      type: 'file',
      action: 'uploaded a file',
      details: 'Added project documentation to shared resources',
      timestamp: new Date('2025-11-03T09:15:00'),
      targetTitle: 'Project_Requirements_v2.pdf',
      metadata: { fileSize: '2.3 MB', fileType: 'PDF' }
    },
    {
      id: '3',
      memberId: '3',
      memberName: 'Carol Davis',
      memberAvatar: '👩‍🔬',
      type: 'comment',
      action: 'commented on a post',
      details: 'Great insights! This will help our team improve performance.',
      timestamp: new Date('2025-11-03T08:45:00'),
      targetTitle: 'React Performance Best Practices'
    },
    {
      id: '4',
      memberId: '4',
      memberName: 'David Wilson',
      memberAvatar: '👨‍🎓',
      type: 'review',
      action: 'completed a review session',
      details: 'JavaScript Fundamentals Review - Advanced level',
      timestamp: new Date('2025-11-03T08:30:00'),
      targetTitle: 'JavaScript Fundamentals Review',
      metadata: { score: 92, duration: 45 }
    },
    {
      id: '5',
      memberId: '5',
      memberName: 'Eva Chen',
      memberAvatar: '👩‍🎨',
      type: 'journal',
      action: 'wrote a journal entry',
      details: 'Reflected on today\'s learning progress and team collaboration',
      timestamp: new Date('2025-11-03T07:20:00'),
      metadata: { reactions: 8 }
    },
    {
      id: '6',
      memberId: '2',
      memberName: 'Bob Smith',
      memberAvatar: '👨‍💻',
      type: 'subject',
      action: 'added a new subject',
      details: 'Created Advanced TypeScript course with 8 chapters',
      timestamp: new Date('2025-11-02T16:30:00'),
      targetTitle: 'Advanced TypeScript'
    },
    {
      id: '7',
      memberId: '1',
      memberName: 'Alice Johnson',
      memberAvatar: '👩‍💼',
      type: 'chat',
      action: 'started an AI workspace',
      details: 'Initiated discussion about project architecture patterns',
      timestamp: new Date('2025-11-02T15:45:00'),
      targetTitle: 'Architecture Discussion Workspace'
    },
    {
      id: '8',
      memberId: '4',
      memberName: 'David Wilson',
      memberAvatar: '👨‍🎓',
      type: 'join',
      action: 'joined the room',
      details: 'Welcome to the team! Looking forward to collaborating.',
      timestamp: new Date('2025-11-02T14:20:00')
    },
    {
      id: '9',
      memberId: '3',
      memberName: 'Carol Davis',
      memberAvatar: '👩‍🔬',
      type: 'file',
      action: 'shared multiple files',
      details: 'Uploaded research materials and reference documents',
      timestamp: new Date('2025-11-02T13:15:00'),
      targetTitle: 'Research_Materials_Bundle.zip',
      metadata: { fileSize: '15.7 MB', fileType: 'ZIP' }
    },
    {
      id: '10',
      memberId: '5',
      memberName: 'Eva Chen',
      memberAvatar: '👩‍🎨',
      type: 'post',
      action: 'shared a design concept',
      details: 'Posted UI mockups for the new dashboard interface',
      timestamp: new Date('2025-11-01T11:30:00'),
      targetTitle: 'Dashboard UI Concepts',
      metadata: { reactions: 15, replies: 7 }
    },
    {
      id: '11',
      memberId: '2',
      memberName: 'Bob Smith',
      memberAvatar: '👨‍💻',
      type: 'review',
      action: 'scheduled review sessions',
      details: 'Set up weekly code review sessions for the team',
      timestamp: new Date('2025-11-01T10:45:00'),
      targetTitle: 'Weekly Code Reviews'
    },
    {
      id: '12',
      memberId: '1',
      memberName: 'Alice Johnson',
      memberAvatar: '👩‍💼',
      type: 'journal',
      action: 'shared team insights',
      details: 'Documented team productivity improvements and collaboration wins',
      timestamp: new Date('2025-10-31T16:20:00'),
      metadata: { reactions: 11 }
    }
  ]);

  // Filter activities based on selected period
  const getFilteredActivities = () => {
    const now = new Date();
    let startDate: Date;

    switch (filterPeriod) {
      case 'day':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        const dayOfWeek = now.getDay();
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
      default:
        startDate = new Date(0);
    }

    return activities.filter(activity => {
      const activityDate = new Date(activity.timestamp);
      const isInPeriod = activityDate >= startDate;
      const matchesMember = selectedMember === 'all' || activity.memberId === selectedMember;
      const matchesType = selectedActivityType === 'all' || activity.type === selectedActivityType;
      
      return isInPeriod && matchesMember && matchesType;
    }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  };

  const filteredActivities = getFilteredActivities();

  // Get activity type icon and color
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'post': return { icon: 'article', color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400' };
      case 'comment': return { icon: 'chat_bubble', color: 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400' };
      case 'file': return { icon: 'attach_file', color: 'text-purple-600 bg-purple-100 dark:bg-purple-900/20 dark:text-purple-400' };
      case 'subject': return { icon: 'school', color: 'text-orange-600 bg-orange-100 dark:bg-orange-900/20 dark:text-orange-400' };
      case 'chat': return { icon: 'psychology', color: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-900/20 dark:text-indigo-400' };
      case 'journal': return { icon: 'book', color: 'text-teal-600 bg-teal-100 dark:bg-teal-900/20 dark:text-teal-400' };
      case 'review': return { icon: 'quiz', color: 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400' };
      case 'join': return { icon: 'person_add', color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400' };
      case 'leave': return { icon: 'person_remove', color: 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400' };
      default: return { icon: 'activity_zone', color: 'text-gray-600 bg-gray-100 dark:bg-gray-900/20 dark:text-gray-400' };
    }
  };

  // Format timestamp
  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) {
      return `${minutes}m ago`;
    } else if (hours < 24) {
      return `${hours}h ago`;
    } else if (days === 1) {
      return 'Yesterday';
    } else if (days < 7) {
      return `${days}d ago`;
    } else {
      return timestamp.toLocaleDateString();
    }
  };

  // Get activity count by period
  const getActivityCount = (period: 'day' | 'week' | 'month') => {
    const now = new Date();
    let startDate: Date;

    switch (period) {
      case 'day':
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        break;
      case 'week':
        const dayOfWeek = now.getDay();
        startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dayOfWeek);
        break;
      case 'month':
        startDate = new Date(now.getFullYear(), now.getMonth(), 1);
        break;
    }

    return activities.filter(activity => new Date(activity.timestamp) >= startDate).length;
  };

  // Simulate data loading
  const handleFilterChange = (type: 'period' | 'member' | 'activity', value: string) => {
    setIsLoading(true);
    setTimeout(() => {
      switch (type) {
        case 'period':
          setFilterPeriod(value as any);
          break;
        case 'member':
          setSelectedMember(value);
          break;
        case 'activity':
          setSelectedActivityType(value);
          break;
      }
      setIsLoading(false);
    }, 300);
  };

  // Get member activity statistics
  const getMemberStats = () => {
    return roomMembers.map(member => {
      const memberActivities = activities.filter(a => a.memberId === member.id);
      const todayActivities = memberActivities.filter(a => {
        const today = new Date();
        const activityDate = new Date(a.timestamp);
        return activityDate.toDateString() === today.toDateString();
      });
      
      return {
        ...member,
        totalActivities: memberActivities.length,
        todayActivities: todayActivities.length,
        lastActivity: memberActivities.length > 0 ? Math.max(...memberActivities.map(a => a.timestamp.getTime())) : 0
      };
    }).sort((a, b) => b.totalActivities - a.totalActivities);
  };

  // Get activity analytics
  const getActivityAnalytics = () => {
    const filtered = getFilteredActivities();
    const typeCount = filtered.reduce((acc, activity) => {
      acc[activity.type] = (acc[activity.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const memberCount = filtered.reduce((acc, activity) => {
      acc[activity.memberId] = (acc[activity.memberId] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return { typeCount, memberCount, total: filtered.length };
  };

  const memberStats = getMemberStats();
  const analytics = getActivityAnalytics();

  return (
    <div className="h-full bg-gray-50 dark:bg-slate-900 overflow-y-auto">
      <div className="p-6 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Room Activities</h1>
            <p className="text-gray-600 dark:text-gray-400">Track member activities and room engagement</p>
          </div>

          {/* Active Members Indicator */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {roomMembers.filter(m => m.isOnline).slice(0, 4).map((member) => (
                <div
                  key={member.id}
                  className="relative w-8 h-8 bg-white dark:bg-slate-700 rounded-full border-2 border-white dark:border-slate-700 flex items-center justify-center"
                  title={`${member.name} (${member.role})`}
                >
                  <span className="text-sm">{member.avatar}</span>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-slate-700"></div>
                </div>
              ))}
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              {roomMembers.filter(m => m.isOnline).length} online
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              {[
                { id: 'timeline', label: 'Timeline', icon: 'timeline', count: filteredActivities.length },
                { id: 'members', label: 'Members', icon: 'people', count: roomMembers.length },
                { id: 'analytics', label: 'Analytics', icon: 'analytics', count: analytics.total }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                  }`}
                >
                  <span className="material-icons-outlined text-lg">{tab.icon}</span>
                  {tab.label}
                  <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs">
                    {tab.count}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Filters - Show only for Timeline tab */}
        {activeTab === 'timeline' && (
          <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700">
            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-primary">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm">Filtering...</span>
              </div>
            )}

            {/* Time Period Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Period:</span>
              <div className="flex bg-gray-100 dark:bg-slate-700 rounded-lg p-1">
                {[
                  { key: 'day', label: 'Today', count: getActivityCount('day') },
                  { key: 'week', label: 'This Week', count: getActivityCount('week') },
                  { key: 'month', label: 'This Month', count: getActivityCount('month') }
                ].map((period) => (
                  <button
                    key={period.key}
                    onClick={() => handleFilterChange('period', period.key)}
                    disabled={isLoading}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1 disabled:opacity-50 ${
                      filterPeriod === period.key
                        ? 'bg-primary text-white'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                    }`}
                  >
                    {period.label}
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      filterPeriod === period.key
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
                    }`}>
                      {period.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Member Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Member:</span>
              <select
                value={selectedMember}
                onChange={(e) => handleFilterChange('member', e.target.value)}
                disabled={isLoading}
                className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50"
              >
                <option value="all">All Members</option>
                {roomMembers.map((member) => (
                  <option key={member.id} value={member.id}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Activity Type Filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Type:</span>
              <select
                value={selectedActivityType}
                onChange={(e) => handleFilterChange('activity', e.target.value)}
                disabled={isLoading}
                className="px-3 py-1.5 bg-white dark:bg-slate-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50"
              >
                <option value="all">All Types</option>
                <option value="post">Posts</option>
                <option value="comment">Comments</option>
                <option value="file">Files</option>
                <option value="subject">Subjects</option>
                <option value="chat">AI Workspaces</option>
                <option value="journal">Journal</option>
                <option value="review">Reviews</option>
                <option value="join">Join/Leave</option>
              </select>
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                handleFilterChange('period', 'day');
                handleFilterChange('member', 'all');
                handleFilterChange('activity', 'all');
              }}
              disabled={isLoading}
              className="px-3 py-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 disabled:opacity-50"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Tab Content */}
        <div className="space-y-4">
          {/* Timeline Tab */}
          {activeTab === 'timeline' && (
            <>
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-gray-400">Loading activities...</p>
                  </div>
                </div>
              ) : filteredActivities.length > 0 ? (
                filteredActivities.map((activity) => {
                  const { icon, color } = getActivityIcon(activity.type);
                  
                  return (
                    <div
                      key={activity.id}
                      className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start gap-4">
                        {/* Activity Icon */}
                        <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
                          <span className="material-icons-outlined text-lg">{icon}</span>
                        </div>

                        {/* Activity Content */}
                        <div className="flex-1 min-w-0">
                          {/* Header */}
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{activity.memberAvatar}</span>
                              <span className="font-medium text-gray-900 dark:text-white">{activity.memberName}</span>
                            </div>
                            <span className="text-gray-600 dark:text-gray-400">{activity.action}</span>
                            {activity.targetTitle && (
                              <span className="font-medium text-primary">"{activity.targetTitle}"</span>
                            )}
                            <span className="text-sm text-gray-500 dark:text-gray-400 ml-auto">
                              {formatTimestamp(activity.timestamp)}
                            </span>
                          </div>

                          {/* Details */}
                          <p className="text-gray-700 dark:text-gray-300 mb-3">{activity.details}</p>

                          {/* Metadata */}
                          {activity.metadata && (
                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                              {activity.metadata.fileSize && (
                                <div className="flex items-center gap-1">
                                  <span className="material-icons-outlined text-sm">storage</span>
                                  <span>{activity.metadata.fileSize}</span>
                                </div>
                              )}
                              {activity.metadata.fileType && (
                                <div className="flex items-center gap-1">
                                  <span className="material-icons-outlined text-sm">description</span>
                                  <span>{activity.metadata.fileType}</span>
                                </div>
                              )}
                              {activity.metadata.score !== undefined && (
                                <div className="flex items-center gap-1">
                                  <span className="material-icons-outlined text-sm">grade</span>
                                  <span>{activity.metadata.score}%</span>
                                </div>
                              )}
                              {activity.metadata.duration && (
                                <div className="flex items-center gap-1">
                                  <span className="material-icons-outlined text-sm">timer</span>
                                  <span>{activity.metadata.duration}m</span>
                                </div>
                              )}
                              {activity.metadata.reactions && (
                                <div className="flex items-center gap-1">
                                  <span className="material-icons-outlined text-sm">favorite</span>
                                  <span>{activity.metadata.reactions} reactions</span>
                                </div>
                              )}
                              {activity.metadata.replies && (
                                <div className="flex items-center gap-1">
                                  <span className="material-icons-outlined text-sm">reply</span>
                                  <span>{activity.metadata.replies} replies</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                /* Empty State */
                <div className="text-center py-12">
                  <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
                    <span className="material-icons-outlined text-6xl">timeline</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                    No activities found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    No activities match your current filters. Try adjusting the time period or member selection.
                  </p>
                </div>
              )}
            </>
          )}

          {/* Members Tab */}
          {activeTab === 'members' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {memberStats.map((member) => (
                <div
                  key={member.id}
                  className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-xl">
                        {member.avatar}
                      </div>
                      {member.isOnline && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-slate-800"></div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 dark:text-white">{member.name}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          member.role === 'admin' ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' :
                          member.role === 'moderator' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400' :
                          'bg-gray-100 text-gray-600 dark:bg-gray-900/20 dark:text-gray-400'
                        }`}>
                          {member.role}
                        </span>
                        <span className={`text-xs ${member.isOnline ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
                          {member.isOnline ? 'Online' : 'Offline'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Total Activities</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{member.totalActivities}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Today</span>
                      <span className="font-semibold text-primary">{member.todayActivities}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Last Activity</span>
                      <span className="text-sm text-gray-900 dark:text-white">
                        {member.lastActivity ? formatTimestamp(new Date(member.lastActivity)) : 'Never'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab('timeline');
                      handleFilterChange('member', member.id);
                    }}
                    className="w-full mt-4 px-4 py-2 bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors text-sm"
                  >
                    View Activities
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              {/* Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Activities</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{analytics.total}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
                      <span className="material-icons-outlined text-blue-600 dark:text-blue-400">timeline</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Members</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">{roomMembers.filter(m => m.isOnline).length}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/20 rounded-lg flex items-center justify-center">
                      <span className="material-icons-outlined text-green-600 dark:text-green-400">people</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Most Active</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{memberStats[0]?.name}</p>
                    </div>
                    <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
                      <span className="material-icons-outlined text-orange-600 dark:text-orange-400">trending_up</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Period</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white capitalize">{filterPeriod}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
                      <span className="material-icons-outlined text-purple-600 dark:text-purple-400">calendar_today</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Activity Type Breakdown */}
              <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Activity Breakdown</h3>
                <div className="space-y-3">
                  {Object.entries(analytics.typeCount).map(([type, count]) => {
                    const { icon, color } = getActivityIcon(type);
                    const percentage = analytics.total > 0 ? (count / analytics.total * 100).toFixed(1) : 0;
                    
                    return (
                      <div key={type} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded ${color} flex items-center justify-center flex-shrink-0`}>
                          <span className="material-icons-outlined text-sm">{icon}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">{type}s</span>
                            <span className="text-sm text-gray-600 dark:text-gray-400">{count} ({percentage}%)</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all duration-300"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Member Activity Chart */}
              <div className="bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Member Activity</h3>
                <div className="space-y-3">
                  {memberStats.slice(0, 5).map((member) => {
                    const maxActivities = Math.max(...memberStats.map(m => m.totalActivities));
                    const percentage = maxActivities > 0 ? (member.totalActivities / maxActivities * 100) : 0;
                    
                    return (
                      <div key={member.id} className="flex items-center gap-3">
                        <div className="flex items-center gap-2 w-32 flex-shrink-0">
                          <span className="text-sm">{member.avatar}</span>
                          <span className="text-sm font-medium text-gray-900 dark:text-white truncate">{member.name}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center mb-1">
                            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                              <div
                                className="bg-primary h-3 rounded-full transition-all duration-300"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">{member.totalActivities}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Activity Summary */}
        {filteredActivities.length > 0 && (
          <div className="mt-8 p-4 bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg border border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Activity Summary
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {filteredActivities.length} activities for the selected period
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">{filteredActivities.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Activities</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoomActivities;