import React from 'react';

const GamesPage: React.FC = () => {
  return (
    <div className="h-screen overflow-auto bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Learning Games 🎮</h1>
          <p className="text-gray-600 dark:text-gray-400">Play, learn, and compete with friends through interactive educational games</p>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Multi-Universe VR Game */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700">
            {/* Game Image */}
            <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <span className="material-icons-outlined text-6xl mb-2">view_in_ar</span>
                  <div className="flex items-center justify-center gap-4">
                    <span className="material-icons-outlined text-4xl">people</span>
                    <span className="material-icons-outlined text-4xl">explore</span>
                    <span className="material-icons-outlined text-4xl">school</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                <span className="material-icons-outlined text-sm">wifi</span>
                Online
              </div>
            </div>
            
            {/* Game Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                🌐 Multi-Universe Learning VR
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Step into a multi-universe virtual reality experience! Meet other students in immersive virtual environments, explore different worlds, and learn together in an interactive 3D space.
              </p>
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">groups</span>
                  Multiplayer VR
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">language</span>
                  Multi-Worlds
                </span>
              </div>
              <a 
                href="https://psu-vr.herokuapp.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-icons-outlined">play_arrow</span>
                Enter VR World
              </a>
            </div>
          </div>

          {/* Minecraft Escape Room */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700">
            {/* Game Image */}
            <div className="h-48 bg-gradient-to-br from-green-500 to-teal-600 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <span className="material-icons-outlined text-6xl mb-2">lock_open</span>
                  <div className="flex items-center justify-center gap-4">
                    <span className="material-icons-outlined text-4xl">extension</span>
                    <span className="material-icons-outlined text-4xl">lightbulb</span>
                    <span className="material-icons-outlined text-4xl">timer</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                <span className="material-icons-outlined text-sm">extension</span>
                Puzzle
              </div>
            </div>
            
            {/* Game Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                🧩 Minecraft Escape Room
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Experience a Minecraft-inspired escape room challenge! Solve creative puzzles, unlock secret passages, and escape the blocky world using your knowledge and problem-solving skills.
              </p>
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">grid_4x4</span>
                  Block Puzzles
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">explore</span>
                  Adventure
                </span>
              </div>
              <a 
                href="https://www.woanminecraftfolio.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-icons-outlined">play_arrow</span>
                Start Adventure
              </a>
            </div>
          </div>

          {/* Cute Virtual Desk */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700">
            {/* Game Image */}
            <div className="h-48 bg-gradient-to-br from-pink-400 to-rose-500 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <span className="material-icons-outlined text-6xl mb-2">desk</span>
                  <div className="flex items-center justify-center gap-4">
                    <span className="material-icons-outlined text-4xl">auto_awesome</span>
                    <span className="material-icons-outlined text-4xl">palette</span>
                    <span className="material-icons-outlined text-4xl">menu_book</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                <span className="material-icons-outlined text-sm">favorite</span>
                Cute
              </div>
            </div>
            
            {/* Game Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                ✨ Cute Virtual Study Desk
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Create and customize your own adorable virtual study space! Decorate your desk with cute items, organize your materials, and study in a cozy, personalized environment that makes learning fun.
              </p>
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">edit</span>
                  Customizable
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">chair</span>
                  Cozy Space
                </span>
              </div>
              <a 
                href="https://www.sooahs-room-folio.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-pink-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-icons-outlined">play_arrow</span>
                Visit My Desk
              </a>
            </div>
          </div>

          {/* Horror Museum Escape */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700">
            {/* Game Image */}
            <div className="h-48 bg-gradient-to-br from-gray-800 to-red-900 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <span className="material-icons-outlined text-6xl mb-2">psychology_alt</span>
                  <div className="flex items-center justify-center gap-4">
                    <span className="material-icons-outlined text-4xl">flashlight_on</span>
                    <span className="material-icons-outlined text-4xl">museum</span>
                    <span className="material-icons-outlined text-4xl">warning</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                <span className="material-icons-outlined text-sm">nightlight</span>
                Horror
              </div>
            </div>
            
            {/* Game Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                👻 Horror Museum Escape
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Dare to enter the haunted museum? Navigate through dark corridors, solve chilling puzzles, and escape before it's too late. A thrilling horror-themed escape room experience with atmospheric tension.
              </p>
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">sentiment_very_dissatisfied</span>
                  Spooky
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">museum</span>
                  Mystery
                </span>
              </div>
              <a 
                href="https://www.codrops-fan-museum.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-icons-outlined">play_arrow</span>
                Enter Museum
              </a>
            </div>
          </div>

          {/* Nature Adventure Game */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700">
            {/* Game Image */}
            <div className="h-48 bg-gradient-to-br from-emerald-500 to-green-600 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <span className="material-icons-outlined text-6xl mb-2">forest</span>
                  <div className="flex items-center justify-center gap-4">
                    <span className="material-icons-outlined text-4xl">hiking</span>
                    <span className="material-icons-outlined text-4xl">landscape</span>
                    <span className="material-icons-outlined text-4xl">explore</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-lime-500 text-gray-900 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                <span className="material-icons-outlined text-sm">nature_people</span>
                Adventure
              </div>
            </div>
            
            {/* Game Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                🌿 Elysium Nature Adventure
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                Embark on a breathtaking journey through pristine natural landscapes! Explore forests, mountains, and serene environments while discovering knowledge hidden in nature's beauty.
              </p>
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-500 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">terrain</span>
                  Exploration
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="material-icons-outlined text-sm">wb_sunny</span>
                  Peaceful
                </span>
              </div>
              <a 
                href="https://elysium.thebenezer.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <span className="material-icons-outlined">play_arrow</span>
                Start Adventure
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GamesPage;