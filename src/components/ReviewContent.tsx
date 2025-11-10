import React, { useState } from 'react'
import MindmapView from './MindmapView'

interface ReviewContentProps {
  onBack: () => void;
}

export const ReviewContent: React.FC<ReviewContentProps> = ({ onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard' | null>(null);
  const [currentMode, setCurrentMode] = useState<'question' | 'content'>('question');

  const questions = [
    {
      id: 1,
      question: "What is the value of x in the equation 2x + 5 = 15?",
      options: ["x = 5", "x = 10", "x = 7.5", "x = 2.5"],
      correctAnswer: 0,
      topic: "Linear Equations",
    },
    {
      id: 2,
      question: "Which method is used to solve quadratic equations?",
      options: ["Factoring", "Quadratic Formula", "Completing the Square", "All of the above"],
      correctAnswer: 3,
      topic: "Quadratic Equations",
    },
    {
      id: 3,
      question: "What is the slope of the line y = 3x + 2?",
      options: ["3", "2", "5", "1"],
      correctAnswer: 0,
      topic: "Linear Functions",
    }
  ];

  const [userAnswers, setUserAnswers] = useState<number[]>([]);

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentMode === 'question') {
      setCurrentMode('content');
    } else {
      setSelectedDifficulty(null);
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setCurrentMode('question');
      } else {
        onBack();
      }
    }
  };

  const handleBack = () => {
    if (currentMode === 'content') {
      setCurrentMode('question');
    } else if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      onBack();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-6 bg-white border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
          <h1 className="text-xl font-semibold text-gray-900">Review Session</h1>
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <div className="flex gap-2">
            {questions.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === currentQuestion ? 'bg-blue-600' :
                  index < currentQuestion ? 'bg-green-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {currentMode === 'question' ? (
          // MCQ Question Mode
          <div className="min-h-full flex items-center justify-center p-6">
            <div className="max-w-2xl w-full bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <div className="mb-6">
                <div className="text-sm font-medium text-blue-600 mb-2">
                  {questions[currentQuestion]?.topic}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {questions[currentQuestion]?.question}
                </h2>
              </div>

              <div className="space-y-3 mb-8">
                {questions[currentQuestion]?.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      userAnswers[currentQuestion] === index
                        ? 'border-blue-500 bg-blue-50 text-blue-900'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        userAnswers[currentQuestion] === index
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {userAnswers[currentQuestion] === index && (
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        )}
                      </div>
                      <span className="font-medium">{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between">
                <button
                  onClick={handleBack}
                  disabled={currentQuestion === 0}
                  className="px-6 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                <button
                  onClick={handleNext}
                  disabled={userAnswers[currentQuestion] === undefined}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  Continue to Content
                </button>
              </div>
            </div>
          </div>
        ) : (
          // Beautiful Content Display - New Layout: Content Left, Buttons Right
          <div className="flex h-full bg-gray-50">
            {/* Content Window - Left Side with Fixed Height and Scrollable */}
            <div className="flex-1 p-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col" style={{ height: 'calc(100vh - 200px)' }}>
                {/* Content Header */}
                <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {questions[currentQuestion]?.topic}
                  </h1>
                  <p className="text-gray-600">
                    Read through the content and explore the interactive elements
                  </p>
                </div>
                
                {/* Scrollable Content Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">
                  {/* Main Article Content */}
                  <article className="bg-white rounded-lg overflow-hidden">
                    <div className="p-8">
                      <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
                        Understanding {questions[currentQuestion]?.topic}
                      </h2>
                      
                      <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p className="text-lg">
                          This comprehensive guide will help you understand the key concepts and practical applications 
                          of <strong>{questions[currentQuestion]?.topic}</strong>. Let's explore the fundamental principles and real-world examples.
                        </p>

                        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                          <h3 className="text-lg font-semibold text-blue-900 mb-3">Key Learning Objectives</h3>
                          <ul className="space-y-2 text-blue-800">
                            <li>• Understand the core principles and foundations</li>
                            <li>• Explore practical applications and use cases</li>
                            <li>• Analyze real-world examples and case studies</li>
                            <li>• Apply knowledge through interactive exercises</li>
                          </ul>
                        </div>

                        <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-4">
                          Core Concepts
                        </h3>
                        
                        <p>
                          The fundamental understanding begins with recognizing the interconnected nature of concepts 
                          within this field. Each element builds upon previous knowledge, creating a comprehensive 
                          framework for practical application.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
                          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
                            <h4 className="font-semibold text-purple-900 mb-3">🧠 Conceptual Framework</h4>
                            <p className="text-purple-800 text-sm">
                              Understanding the theoretical foundations and how they apply to real-world scenarios.
                            </p>
                          </div>
                          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
                            <h4 className="font-semibold text-green-900 mb-3">⚡ Practical Applications</h4>
                            <p className="text-green-800 text-sm">
                              Hands-on implementation strategies and best practices for immediate use.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>

                  {/* Interactive Mindmap Section */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                      <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-3">
                        🗺️ Interactive Knowledge Map
                        <span className="text-sm font-normal text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                          Explore Connections
                        </span>
                      </h3>
                      <p className="text-gray-600 mt-2">
                        Visualize the relationships between key concepts and explore different learning paths.
                      </p>
                    </div>
                    <div style={{ height: '600px' }}>
                      <MindmapView />
                    </div>
                  </div>

                  {/* Summary Section */}
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-200 p-8">
                    <h3 className="text-xl font-semibold text-indigo-900 mb-4">
                      📝 Key Takeaways
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-xl">💡</span>
                        </div>
                        <h4 className="font-medium text-indigo-900 mb-2">Understand</h4>
                        <p className="text-sm text-indigo-700">Grasp the fundamental concepts</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-xl">🔄</span>
                        </div>
                        <h4 className="font-medium text-purple-900 mb-2">Apply</h4>
                        <p className="text-sm text-purple-700">Practice with real examples</p>
                      </div>
                      <div className="text-center">
                        <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-xl">🚀</span>
                        </div>
                        <h4 className="font-medium text-pink-900 mb-2">Master</h4>
                        <p className="text-sm text-pink-700">Achieve proficiency through repetition</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons Panel - Right Side */}
            <div className="w-72 p-4 bg-white border-l border-gray-200">
              <div className="sticky top-4">
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 border border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <span className="text-base">📊</span>
                    Rate Difficulty
                  </h4>
                  <div className="space-y-2">
                    {[
                      { id: 'easy', label: 'Easy', emoji: '🟢', color: 'green' },
                      { id: 'medium', label: 'Medium', emoji: '🟡', color: 'yellow' },
                      { id: 'hard', label: 'Hard', emoji: '🔴', color: 'red' }
                    ].map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setSelectedDifficulty(option.id as 'easy' | 'medium' | 'hard')}
                        className={`w-full text-left px-3 py-2 rounded-lg border transition-all ${
                          selectedDifficulty === option.id
                            ? option.color === 'green'
                              ? 'border-green-500 bg-green-50 shadow-sm'
                              : option.color === 'yellow'
                              ? 'border-yellow-500 bg-yellow-50 shadow-sm'
                              : 'border-red-500 bg-red-50 shadow-sm'
                            : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{option.emoji}</span>
                          <span className="font-medium text-sm text-gray-900">{option.label}</span>
                          {selectedDifficulty === option.id && (
                            <svg className="w-4 h-4 text-blue-500 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Navigation Buttons */}
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
                    <button
                      onClick={handleBack}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                      Back
                    </button>
                    
                    <button
                      onClick={handleNext}
                      disabled={!selectedDifficulty}
                      className="w-full px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                    >
                      {currentQuestion === questions.length - 1 ? 'Complete' : 'Next →'}
                    </button>
                    
                    {selectedDifficulty && (
                      <div className="text-center text-xs text-gray-500 mt-1">
                        <span className={`font-medium ${
                          selectedDifficulty === 'easy' ? 'text-green-600' :
                          selectedDifficulty === 'medium' ? 'text-yellow-600' :
                          'text-red-600'
                        }`}>
                          ✓ {selectedDifficulty}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Navigation for Content Mode - REMOVED, now in right panel */}
      {false && currentMode === 'content' && (
        <div className="bg-white border-t border-gray-200 p-6">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <button
              onClick={handleBack}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Question
            </button>
            
            <div className="flex items-center gap-4">
              {selectedDifficulty && (
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>Difficulty rated:</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedDifficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    selectedDifficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {selectedDifficulty}
                  </span>
                </div>
              )}
              
              <button
                onClick={handleNext}
                disabled={!selectedDifficulty}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
              >
                {currentQuestion === questions.length - 1 ? 'Complete Review' : 'Next Question'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
