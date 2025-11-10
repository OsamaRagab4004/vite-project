import React, { useState } from 'react';
import Topics from './Topics';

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

interface ChaptersProps {
  subject: Subject;
  onBack: () => void;
}

const Chapters: React.FC<ChaptersProps> = ({ subject, onBack }) => {
  const [chapters, setChapters] = useState<Chapter[]>([
    {
      id: '1',
      title: 'Introduction to AI in Marketing',
      topics: 5,
      level: 'Easy'
    },
    {
      id: '2',
      title: 'AI Tools & Platforms',
      topics: 8,
      level: 'Medium'
    },
    {
      id: '3',
      title: 'Prompt Engineering for Marketing',
      topics: 12,
      level: 'Hard'
    },
    {
      id: '4',
      title: 'AI Content Creation Strategies',
      topics: 7,
      level: 'Medium'
    },
    {
      id: '5',
      title: 'Campaign Implementation',
      topics: 3,
      level: 'Easy'
    }
  ]);

  const [newChapterName, setNewChapterName] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);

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

  const handleAddChapter = (e?: React.KeyboardEvent) => {
    if ((!e || e.key === 'Enter') && newChapterName.trim()) {
      const newChapter: Chapter = {
        id: Date.now().toString(),
        title: newChapterName.trim(),
        topics: 0,
        level: 'Easy'
      };
      setChapters([...chapters, newChapter]);
      setNewChapterName('');
    }
  };

  const handlePlusClick = () => {
    handleAddChapter();
  };

  const handleDeleteChapter = (chapterId: string) => {
    setChapters(chapters.filter(chapter => chapter.id !== chapterId));
  };

  // Show Topics component if a chapter is selected
  if (selectedChapter) {
    return (
      <Topics 
        subject={subject}
        chapter={selectedChapter} 
        onBack={() => setSelectedChapter(null)} 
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
              <span className="text-gray-900 font-medium">{subject.title}</span>
            </div>
          </div>

          <div className="text-left mb-6">
            <h1 className="text-4xl font-bold text-gray-900">{subject.title}</h1>
          </div>

          {/* Chapters List */}
          <div className="space-y-2.5">
            {chapters.map((chapter) => (
              <div
                key={chapter.id}
                onClick={() => setSelectedChapter(chapter)}
                className="group bg-white hover:bg-gray-50 border border-gray-100 rounded-lg py-2 px-3 transition-all duration-200 hover:shadow-sm cursor-pointer"
              >
                <div className="flex items-center">
                  {/* Chapter Info */}
                  <div className="flex items-center gap-2 flex-1">
                    {/* Chapter Icon */}
                    <div className="w-7 h-7 bg-gray-100 rounded-md flex items-center justify-center">
                      <span className="material-icons-outlined text-gray-600 text-sm">article</span>
                    </div>
                    
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium text-gray-900 text-sm">
                        {chapter.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right Side Data */}
                  <div className="flex items-center">
                    {/* Topics Count */}
                    <div className="w-20 text-gray-600 text-xs text-right">
                      <span className="font-medium">{chapter.topics}</span> topics
                    </div>

                    {/* Level Badge */}
                    <div className="w-24 ml-4 flex justify-center">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${getLevelColor(chapter.level)}`}>
                        {chapter.level}
                      </span>
                    </div>

                    {/* Settings Menu */}
                    <div className="w-8 ml-3 relative">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(openMenuId === chapter.id ? null : chapter.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded-md transition-all duration-200"
                      >
                        <span className="material-icons-outlined text-gray-400 text-sm">more_horiz</span>
                      </button>
                      
                      {/* Dropdown Menu */}
                      {openMenuId === chapter.id && (
                        <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-10 min-w-[120px]">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteChapter(chapter.id);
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

          {/* Add New Chapter */}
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
                  value={newChapterName}
                  onChange={(e) => setNewChapterName(e.target.value)}
                  onKeyDown={handleAddChapter}
                  placeholder="Add new chapter..."
                  className="flex-1 bg-transparent text-gray-900 text-sm font-medium placeholder-gray-400 focus:outline-none border-none"
                />
              </div>
            </div>
          </div>

          {/* Empty State */}
          {chapters.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-icons-outlined text-gray-400 text-2xl">article</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No chapters yet</h3>
              <p className="text-gray-500 mb-6">Get started by adding your first chapter</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chapters;