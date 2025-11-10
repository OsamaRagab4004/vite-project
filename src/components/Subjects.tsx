import React, { useState, useEffect } from 'react';
import Chapters from './Chapters';

interface Subject {
  id: string;
  title: string;
  chapters: number;
  complexity: 'Easy' | 'Medium' | 'Hard';
  score: number;
}

const Subjects: React.FC = () => {
  const [subjects, setSubjects] = useState<Subject[]>([
    {
      id: '1',
      title: 'AI-Powered Content Marketing',
      chapters: 12,
      complexity: 'Hard',
      score: 87
    },
    {
      id: '2',
      title: 'Machine Learning for Customer Analytics',
      chapters: 24,
      complexity: 'Hard',
      score: 92
    },
    {
      id: '3',
      title: 'Social Media Marketing Strategy',
      chapters: 18,
      complexity: 'Medium',
      score: 74
    },
    {
      id: '4',
      title: 'Email Marketing & Automation',
      chapters: 15,
      complexity: 'Easy',
      score: 95
    },
    {
      id: '5',
      title: 'SEO & Digital Marketing Fundamentals',
      chapters: 20,
      complexity: 'Medium',
      score: 81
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
        chapters: 0, // Default chapters
        complexity: 'Easy', // Default complexity
        score: 0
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
        return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Medium':
        return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'Hard':
        return 'bg-rose-50 text-rose-600 border-rose-100';
      default:
        return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  // Show Chapters component if a subject is selected
  if (selectedSubject) {
    return (
      <Chapters 
        subject={selectedSubject} 
        onBack={() => setSelectedSubject(null)} 
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden">
      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-8 pt-6">
          {/* Title */}
          <div className="text-left mb-6">
            <h1 className="text-4xl font-bold text-gray-900">Marketing Learning Paths</h1>
          </div>



          {/* Subjects List - Optimized Design */}
          <div className="space-y-2.5">
            {subjects.map((subject) => (
              <div
                key={subject.id}
                onClick={() => setSelectedSubject(subject)}
                className="group bg-white hover:bg-gray-50 border border-gray-100 rounded-lg py-2 px-3 transition-all duration-200 hover:shadow-sm cursor-pointer"
              >
                <div className="flex items-center">
                  {/* Subject Info - Fixed Width */}
                  <div className="flex items-center gap-2 flex-1">
                    {/* Folder Icon */}
                    <div className="w-7 h-7 bg-gray-100 rounded-md flex items-center justify-center">
                      <span className="material-icons-outlined text-gray-600 text-sm">folder</span>
                    </div>
                    
                    <div className="min-w-0 flex-1">
                      <h3 className="font-medium text-gray-900 text-sm">
                        {subject.title}
                      </h3>
                    </div>
                  </div>

                  {/* Right Side Data - Fixed Positions */}
                  <div className="flex items-center">
                    {/* Chapters Count - Fixed Width Column */}
                    <div className="w-20 text-gray-600 text-xs text-right">
                      <span className="font-medium">{subject.chapters}</span> chapters
                    </div>

                    {/* Complexity Badge - Fixed Width Column */}
                    <div className="w-24 ml-4 flex justify-center">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getComplexityColor(subject.complexity)}`}>
                        {subject.complexity}
                      </span>
                    </div>

                    {/* Settings Menu - Fixed Width */}
                    <div className="w-8 ml-3 relative">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(openMenuId === subject.id ? null : subject.id);
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-gray-100 rounded-md transition-all duration-200"
                      >
                        <span className="material-icons-outlined text-gray-400 text-sm">more_horiz</span>
                      </button>
                      
                      {/* Dropdown Menu */}
                      {openMenuId === subject.id && (
                        <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-10 min-w-[120px]">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteSubject(subject.id);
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

          {/* Add New Subject - Simple Input */}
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
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  onKeyDown={handleAddSubject}
                  placeholder="Add new marketing topic..."
                  className="flex-1 bg-transparent text-gray-900 text-sm font-medium placeholder-gray-400 focus:outline-none border-none"
                />
              </div>
            </div>
          </div>

          {/* Empty State for no subjects */}
          {subjects.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="material-icons-outlined text-gray-400 text-2xl">school</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No marketing topics yet</h3>
              <p className="text-gray-500 mb-6">Get started by adding your first marketing learning path</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Subjects;