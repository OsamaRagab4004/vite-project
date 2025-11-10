import React, { useState, useEffect } from 'react';
import Chapters from './Chapters';

interface Subject {
  id: string;
  title: string;
  chapters: number;
  complexity: 'Easy' | 'Medium' | 'Hard';
}

const RoomSubjects: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([
    {
      id: '1',
      title: 'Mathematics',
      chapters: 12,
      complexity: 'Hard'
    },
    {
      id: '2',
      title: 'Computer Science',
      chapters: 24,
      complexity: 'Hard'
    },
    {
      id: '3',
      title: 'Physics',
      chapters: 18,
      complexity: 'Medium'
    },
    {
      id: '4',
      title: 'Literature',
      chapters: 15,
      complexity: 'Easy'
    },
    {
      id: '5',
      title: 'History',
      chapters: 20,
      complexity: 'Medium'
    }
  ]);

  const [newSubjectName, setNewSubjectName] = useState('');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  const handleAddSubject = (e?: React.KeyboardEvent) => {
    if ((!e || e.key === 'Enter') && newSubjectName.trim()) {
      const subject: Subject = {
        id: Date.now().toString(),
        title: newSubjectName.trim(),
        chapters: 0,
        complexity: 'Easy'
      };
      setSubjects([...subjects, subject]);
      setNewSubjectName('');
    }
  };

  const handlePlusClick = () => {
    handleAddSubject();
  };

  const handleDeleteSubject = (subjectId: string) => {
    setSubjects(subjects.filter(subject => subject.id !== subjectId));
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setOpenMenuId(null);
    };

    if (openMenuId) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [openMenuId]);

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'Easy':
        return 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400';
      case 'Medium':
        return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400';
      case 'Hard':
        return 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/20 dark:text-rose-400';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-100 dark:bg-slate-700 dark:text-slate-400';
    }
  };

  // Show Chapters component if a subject is selected
  if (selectedSubject) {
    return (
      <div className="h-full overflow-hidden">
        <Chapters 
          subject={selectedSubject} 
          onBack={() => setSelectedSubject(null)} 
        />
      </div>
    );
  }

  return (
    <div className="h-full bg-slate-50 dark:bg-slate-900 overflow-y-auto">
      <div className="p-6">
        {/* Title */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Room Subjects</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Manage subjects for this room</p>
        </div>

        {/* Subjects List */}
        <div className="space-y-3">
          {subjects.map((subject) => (
            <div
              key={subject.id}
              onClick={() => setSelectedSubject(subject)}
              className="group bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg p-4 transition-all duration-200 hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center">
                {/* Subject Info */}
                <div className="flex items-center gap-3 flex-1">
                  {/* Folder Icon */}
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="material-icons-outlined text-primary">folder</span>
                  </div>
                  
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {subject.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {subject.chapters} chapters
                    </p>
                  </div>
                </div>

                {/* Right Side Data */}
                <div className="flex items-center gap-4">
                  {/* Complexity Badge */}
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getComplexityColor(subject.complexity)}`}>
                    {subject.complexity}
                  </span>

                  {/* Chapters */}
                  <div className="text-center">
                    <div className="text-lg font-bold text-slate-900 dark:text-white">{subject.chapters}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Chapters</div>
                  </div>

                  {/* Settings Menu */}
                  <div className="relative">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenMenuId(openMenuId === subject.id ? null : subject.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-2 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-lg transition-all duration-200"
                    >
                      <span className="material-icons-outlined text-slate-400 text-lg">more_vert</span>
                    </button>
                    
                    {/* Dropdown Menu */}
                    {openMenuId === subject.id && (
                      <div className="absolute right-0 top-full mt-1 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg shadow-lg py-1 z-10 min-w-[140px]">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteSubject(subject.id);
                            setOpenMenuId(null);
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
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

        {/* Add New Subject */}
        <div className="mt-6">
          <div className="group bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 rounded-lg p-4 transition-all duration-200 cursor-pointer border-dashed">
            <div className="flex items-center gap-3">
              {/* Plus Icon */}
              <div 
                onClick={handlePlusClick}
                className="w-10 h-10 bg-primary/10 hover:bg-primary/20 rounded-lg flex items-center justify-center cursor-pointer transition-colors"
              >
                <span className="material-icons-outlined text-primary">add</span>
              </div>
              
              {/* Input */}
              <input
                type="text"
                value={newSubjectName}
                onChange={(e) => setNewSubjectName(e.target.value)}
                onKeyDown={handleAddSubject}
                placeholder="Add new subject..."
                className="flex-1 bg-transparent text-slate-900 dark:text-white font-medium placeholder-slate-400 focus:outline-none border-none"
              />
            </div>
          </div>
        </div>

        {/* Empty State */}
        {subjects.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-icons-outlined text-primary text-2xl">school</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No subjects yet</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-6">Get started by adding your first subject to this room</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoomSubjects;