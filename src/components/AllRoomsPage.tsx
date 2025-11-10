import React, { useState } from 'react';

interface Room {
  id: string;
  name: string;
  description: string;
  members: number;
  category: string;
  isPublic: boolean;
  createdBy: string;
  createdAt: string;
}

const AllRoomsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const [rooms] = useState<Room[]>([
    {
      id: '1',
      name: 'Study Group - Mathematics',
      description: 'A collaborative space for math enthusiasts to solve problems together',
      members: 24,
      category: 'Study',
      isPublic: true,
      createdBy: 'John Smith',
      createdAt: '2025-10-15'
    },
    {
      id: '2',
      name: 'Project Planning Hub',
      description: 'Coordinate and track project milestones with your team',
      members: 12,
      category: 'Work',
      isPublic: true,
      createdBy: 'Sarah Johnson',
      createdAt: '2025-10-20'
    },
    {
      id: '3',
      name: 'Code Review Sessions',
      description: 'Share code and get feedback from experienced developers',
      members: 45,
      category: 'Development',
      isPublic: true,
      createdBy: 'Mike Chen',
      createdAt: '2025-10-10'
    },
    {
      id: '4',
      name: 'Design Brainstorming',
      description: 'Creative space for UI/UX designers to share ideas and inspiration',
      members: 18,
      category: 'Design',
      isPublic: true,
      createdBy: 'Emily Davis',
      createdAt: '2025-10-25'
    },
    {
      id: '5',
      name: 'Book Club Discussion',
      description: 'Monthly book discussions and reading recommendations',
      members: 31,
      category: 'Leisure',
      isPublic: true,
      createdBy: 'Alex Rodriguez',
      createdAt: '2025-10-05'
    },
    {
      id: '6',
      name: 'Fitness & Wellness',
      description: 'Share workout routines and health tips',
      members: 22,
      category: 'Health',
      isPublic: true,
      createdBy: 'Lisa Brown',
      createdAt: '2025-10-18'
    }
  ]);

  const categories = ['all', 'Study', 'Work', 'Development', 'Design', 'Leisure', 'Health'];

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         room.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || room.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Study': 'bg-blue-100 text-blue-700',
      'Work': 'bg-purple-100 text-purple-700',
      'Development': 'bg-green-100 text-green-700',
      'Design': 'bg-pink-100 text-pink-700',
      'Leisure': 'bg-amber-100 text-amber-700',
      'Health': 'bg-teal-100 text-teal-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const handleJoinRoom = (roomId: string) => {
    console.log('Joining room:', roomId);
    // Add join room logic here
  };

  return (
    <div className="h-screen overflow-y-auto bg-slate-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">All Rooms</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Discover and join public rooms to collaborate with others
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <span className="material-icons-outlined absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              type="text"
              placeholder="Search rooms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-6 hover:shadow-lg transition-shadow"
            >
              {/* Room Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center">
                    <span className="material-icons-outlined text-white text-xl">meeting_room</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white text-lg">
                      {room.name}
                    </h3>
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(room.category)}`}>
                      {room.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                {room.description}
              </p>

              {/* Room Info */}
              <div className="flex items-center gap-4 mb-4 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">people</span>
                  <span>{room.members} members</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">public</span>
                  <span>Public</span>
                </div>
              </div>

              {/* Creator Info */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
                    <span className="material-icons-outlined text-slate-600 dark:text-slate-400 text-xs">person</span>
                  </div>
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    by {room.createdBy}
                  </span>
                </div>
                <button
                  onClick={() => handleJoinRoom(room.id)}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                >
                  Join Room
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <span className="material-icons-outlined text-slate-300 dark:text-slate-600 text-6xl mb-4">
              meeting_room
            </span>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              No rooms found
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllRoomsPage;
