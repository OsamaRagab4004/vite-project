import React, { useState } from 'react';
import RoomPage from './RoomPage';

interface Room {
  id: string;
  name: string;
  description: string;
  members: number;
  category: string;
  role: 'Owner' | 'Admin' | 'Member';
  lastActivity: string;
  unreadMessages: number;
}

const MyRoomsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomDescription, setNewRoomDescription] = useState('');
  const [newRoomCategory, setNewRoomCategory] = useState('Study');
  const [showSettingsMenu, setShowSettingsMenu] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);
  const [openRoomId, setOpenRoomId] = useState<string | null>(null);

  const [rooms, setRooms] = useState<Room[]>([
    {
      id: '1',
      name: 'Personal Study Space',
      description: 'My private workspace for daily learning and notes',
      members: 1,
      category: 'Study',
      role: 'Owner',
      lastActivity: '2 hours ago',
      unreadMessages: 0
    },
    {
      id: '2',
      name: 'Team Project Alpha',
      description: 'Collaborative space for the Alpha project development',
      members: 8,
      category: 'Work',
      role: 'Admin',
      lastActivity: '30 minutes ago',
      unreadMessages: 5
    },
    {
      id: '3',
      name: 'Weekend Learning Club',
      description: 'Weekly study sessions with friends',
      members: 4,
      category: 'Study',
      role: 'Member',
      lastActivity: '1 day ago',
      unreadMessages: 12
    },
    {
      id: '4',
      name: 'Code Review Squad',
      description: 'Peer code reviews and best practices discussion',
      members: 6,
      category: 'Development',
      role: 'Admin',
      lastActivity: '3 hours ago',
      unreadMessages: 2
    }
  ]);

  const categories = ['Study', 'Work', 'Development', 'Design', 'Leisure', 'Health'];

  const filteredRooms = rooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      'Owner': 'bg-purple-100 text-purple-700',
      'Admin': 'bg-blue-100 text-blue-700',
      'Member': 'bg-green-100 text-green-700'
    };
    return colors[role] || 'bg-gray-100 text-gray-700';
  };

  const handleCreateRoom = () => {
    if (newRoomName.trim()) {
      const newRoom: Room = {
        id: Date.now().toString(),
        name: newRoomName,
        description: newRoomDescription,
        members: 1,
        category: newRoomCategory,
        role: 'Owner',
        lastActivity: 'Just now',
        unreadMessages: 0
      };
      setRooms([newRoom, ...rooms]);
      setNewRoomName('');
      setNewRoomDescription('');
      setNewRoomCategory('Study');
      setShowCreateModal(false);
    }
  };

  const handleLeaveRoom = (roomId: string) => {
    if (window.confirm('Are you sure you want to leave this room?')) {
      setRooms(rooms.filter(room => room.id !== roomId));
      setShowSettingsMenu(null);
    }
  };

  const handleDeleteRoom = (roomId: string) => {
    setShowDeleteModal(roomId);
    setShowSettingsMenu(null);
  };

  const confirmDeleteRoom = (roomId: string) => {
    setRooms(rooms.filter(room => room.id !== roomId));
    setShowDeleteModal(null);
  };

  const handleOpenRoom = (roomId: string) => {
    setOpenRoomId(roomId);
  };

  const handleBackToRooms = () => {
    setOpenRoomId(null);
  };

  // If a room is open, show the RoomPage component
  if (openRoomId) {
    const room = rooms.find(r => r.id === openRoomId);
    if (room) {
      return (
        <RoomPage 
          roomId={room.id}
          roomName={room.name}
          onBack={handleBackToRooms}
        />
      );
    }
  }

  return (
    <div 
      className="h-screen overflow-y-auto bg-slate-50 dark:bg-slate-900"
      onClick={() => setShowSettingsMenu(null)}
    >
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">My Rooms</h1>
            <p className="text-slate-600 dark:text-slate-400">
              Manage your personal and joined rooms
            </p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            <span className="material-icons-outlined">add</span>
            <span>Create Room</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <span className="material-icons-outlined absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              type="text"
              placeholder="Search your rooms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Rooms Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 p-4 hover:shadow-lg transition-shadow h-80 flex flex-col relative group"
            >
              {/* Unread Badge */}
              {room.unreadMessages > 0 && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold z-10">
                  {room.unreadMessages}
                </div>
              )}

              {/* Actions Menu */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                <button
                  onClick={() => handleOpenRoom(room.id)}
                  className="p-1.5 text-primary bg-white dark:bg-slate-700 hover:bg-primary/10 rounded-lg transition-colors shadow-md"
                  title="Open Room"
                >
                  <span className="material-icons-outlined text-base">open_in_new</span>
                </button>
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowSettingsMenu(showSettingsMenu === room.id ? null : room.id);
                    }}
                    className="p-1.5 text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-colors shadow-md"
                    title="Settings"
                  >
                    <span className="material-icons-outlined text-base">settings</span>
                  </button>
                  
                  {/* Settings Dropdown */}
                  {showSettingsMenu === room.id && (
                    <div 
                      className="absolute top-full right-0 mt-1 w-48 bg-white dark:bg-slate-700 rounded-lg shadow-xl border border-slate-200 dark:border-slate-600 py-1 z-50"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => handleDeleteRoom(room.id)}
                        className="w-full px-4 py-2 text-left text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 transition-colors"
                      >
                        <span className="material-icons-outlined text-base">delete</span>
                        <span>Delete Room</span>
                      </button>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => handleLeaveRoom(room.id)}
                  className="p-1.5 text-red-500 bg-white dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors shadow-md"
                  title="Leave Room"
                >
                  <span className="material-icons-outlined text-base">exit_to_app</span>
                </button>
              </div>

              {/* Room Icon */}
              <div className="flex justify-center mb-3">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/60 rounded-lg flex items-center justify-center">
                  <span className="material-icons-outlined text-white text-3xl">meeting_room</span>
                </div>
              </div>
              
              {/* Room Info */}
              <div className="flex-1 flex flex-col items-center text-center">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1 line-clamp-2">
                  {room.name}
                </h3>
                
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium mb-2 ${getRoleColor(room.role)}`}>
                  {room.role}
                </span>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 line-clamp-2 flex-1">
                  {room.description}
                </p>
              </div>

              {/* Room Stats */}
              <div className="border-t border-slate-200 dark:border-slate-700 pt-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1">
                    <span className="material-icons-outlined text-sm">people</span>
                    <span>{room.members}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-icons-outlined text-sm">label</span>
                    <span>{room.category}</span>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <span className="material-icons-outlined text-sm">schedule</span>
                  <span>{room.lastActivity}</span>
                </div>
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
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              {searchQuery ? 'Try a different search term' : 'Create your first room to get started'}
            </p>
            {!searchQuery && (
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
              >
                Create Room
              </button>
            )}
          </div>
        )}

        {/* Create Room Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 max-w-md w-full">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Create New Room
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Room Name *
                  </label>
                  <input
                    type="text"
                    value={newRoomName}
                    onChange={(e) => setNewRoomName(e.target.value)}
                    placeholder="Enter room name"
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Description
                  </label>
                  <textarea
                    value={newRoomDescription}
                    onChange={(e) => setNewRoomDescription(e.target.value)}
                    placeholder="Describe your room's purpose"
                    rows={3}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Category
                  </label>
                  <select
                    value={newRoomCategory}
                    onChange={(e) => setNewRoomCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    setNewRoomName('');
                    setNewRoomDescription('');
                  }}
                  className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateRoom}
                  disabled={!newRoomName.trim()}
                  className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Create Room
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl p-6 max-w-md w-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-icons-outlined text-red-500 text-2xl">warning</span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Delete Room
                </h2>
              </div>
              
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                Are you sure you want to permanently delete this room? This action cannot be undone and all room data will be lost.
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => confirmDeleteRoom(showDeleteModal)}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  Delete Room
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRoomsPage;
