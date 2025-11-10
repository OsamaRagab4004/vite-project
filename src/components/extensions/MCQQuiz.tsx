
import React, { useState, useEffect } from 'react';
import { NodeViewWrapper, NodeViewProps } from '@tiptap/react';

const quizData = [
  {
    question: "What is 2 + 3?",
    options: ["3", "4", "5", "6"],
    correctAnswer: "5",
  },
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: "Paris",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correctAnswer: "Mars",
  },
 
];

const MCQQuizComponent: React.FC<NodeViewProps> = ({ node }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [score, setScore] = useState<number | null>(null);
  const [scoreHistory, setScoreHistory] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  // Get selected text from node attributes and log it
  const selectedText = node.attrs.selectedText || '';

  useEffect(() => {
    if (selectedText) {
      console.log('Selected text passed to MCQ component:', selectedText);
    }
  }, [selectedText]);

  useEffect(() => {
    const storedHistory = localStorage.getItem('quizScoreHistory');
    if (storedHistory) {
      setScoreHistory(JSON.parse(storedHistory));
    }
  }, []);

  const handleAnswerSelect = (option: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: option,
    });
  };

  const calculateScore = () => {
    let currentScore = 0;
    quizData.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        currentScore++;
      }
    });
    const newScore = (currentScore / quizData.length) * 100;
    setScore(newScore);
    const newHistory = [...scoreHistory, newScore];
    setScoreHistory(newHistory);
    localStorage.setItem('quizScoreHistory', JSON.stringify(newHistory));
    setShowResult(true);
  };

  const resetQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setScore(null);
    setShowResult(false);
  };

  const startQuiz = () => {
    resetQuiz();
    setIsModalOpen(true);
  };

  const renderModal = () => (
    <div style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%', 
      backgroundColor: 'rgba(0, 0, 0, 0.6)', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(4px)'
    }}>
      <div style={{ 
        backgroundColor: 'white', 
        borderRadius: '16px', 
        width: '90%',
        maxWidth: '600px',
        maxHeight: '80vh',
        overflow: 'auto',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        border: '1px solid rgba(229, 231, 235, 0.8)',
        position: 'relative'
      }}>
        {/* Close Button */}
        <button
          onClick={() => setIsModalOpen(false)}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            fontSize: '24px',
            cursor: 'pointer',
            color: '#6B7280',
            padding: '4px',
            borderRadius: '6px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '32px',
            height: '32px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F3F4F6';
            e.currentTarget.style.color = '#374151';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#6B7280';
          }}
        >
          ✕
        </button>

        {showResult ? (
          <div style={{ padding: '32px' }}>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: score && score >= 70 ? '#10B981' : score && score >= 50 ? '#F59E0B' : '#EF4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 24px auto'
              }}>
                <span style={{ fontSize: '36px', color: 'white' }}>
                  {score && score >= 70 ? '🎉' : score && score >= 50 ? '👍' : '📚'}
                </span>
              </div>
              <h2 style={{ 
                fontSize: '28px', 
                fontWeight: '700', 
                color: '#1F2937', 
                margin: '0 0 8px 0' 
              }}>
                Quiz Complete!
              </h2>
              <p style={{ 
                fontSize: '18px', 
                color: '#6B7280', 
                margin: '0 0 16px 0' 
              }}>
                Your score: <span style={{ fontWeight: '600', color: '#1F2937' }}>{score?.toFixed(1)}%</span>
              </p>
              <p style={{ 
                fontSize: '14px', 
                color: '#9CA3AF' 
              }}>
                You answered {Math.round((score || 0) / 100 * quizData.length)} out of {quizData.length} questions correctly
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '32px' }}>
              <button 
                onClick={() => { resetQuiz(); setIsModalOpen(false); }}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#6B7280',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#4B5563'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#6B7280'}
              >
                Close
              </button>
              <button 
                onClick={resetQuiz}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#3B82F6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563EB'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3B82F6'}
              >
                Try Again
              </button>
            </div>

            {scoreHistory.length > 0 && (
              <div style={{
                backgroundColor: '#F9FAFB',
                borderRadius: '12px',
                padding: '24px'
              }}>
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  color: '#1F2937', 
                  margin: '0 0 16px 0' 
                }}>
                  Score History
                </h3>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', 
                  gap: '8px' 
                }}>
                  {scoreHistory.map((s, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: 'white',
                        padding: '8px 12px',
                        borderRadius: '8px',
                        textAlign: 'center',
                        fontSize: '14px',
                        fontWeight: '500',
                        color: '#374151',
                        border: '1px solid #E5E7EB'
                      }}
                    >
                      {s.toFixed(1)}%
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{ padding: '32px' }}>
            {/* Progress Bar */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '8px' 
              }}>
                <span style={{ fontSize: '14px', color: '#6B7280', fontWeight: '500' }}>
                  Question {currentQuestionIndex + 1} of {quizData.length}
                </span>
                <span style={{ fontSize: '14px', color: '#6B7280' }}>
                  {Math.round(((currentQuestionIndex + 1) / quizData.length) * 100)}%
                </span>
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                backgroundColor: '#E5E7EB',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${((currentQuestionIndex + 1) / quizData.length) * 100}%`,
                  height: '100%',
                  backgroundColor: '#3B82F6',
                  transition: 'width 0.3s ease'
                }} />
              </div>
            </div>

            {/* Question */}
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: '600', 
              color: '#1F2937', 
              margin: '0 0 24px 0',
              lineHeight: '1.4'
            }}>
              {quizData[currentQuestionIndex].question}
            </h2>

            {/* Options */}
            <div style={{ marginBottom: '32px' }}>
              {quizData[currentQuestionIndex].options.map((option, index) => (
                <button
                  key={option}
                  onClick={() => handleAnswerSelect(option)}
                  style={{
                    width: '100%',
                    padding: '16px 20px',
                    margin: '0 0 12px 0',
                    backgroundColor: selectedAnswers[currentQuestionIndex] === option ? '#EBF8FF' : 'white',
                    border: selectedAnswers[currentQuestionIndex] === option ? '2px solid #3B82F6' : '2px solid #E5E7EB',
                    borderRadius: '12px',
                    fontSize: '16px',
                    color: selectedAnswers[currentQuestionIndex] === option ? '#1E40AF' : '#374151',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedAnswers[currentQuestionIndex] !== option) {
                      e.currentTarget.style.backgroundColor = '#F9FAFB';
                      e.currentTarget.style.borderColor = '#D1D5DB';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedAnswers[currentQuestionIndex] !== option) {
                      e.currentTarget.style.backgroundColor = 'white';
                      e.currentTarget.style.borderColor = '#E5E7EB';
                    }
                  }}
                >
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: selectedAnswers[currentQuestionIndex] === option ? '#3B82F6' : 'transparent',
                    border: selectedAnswers[currentQuestionIndex] === option ? 'none' : '2px solid #D1D5DB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {selectedAnswers[currentQuestionIndex] === option && (
                      <span style={{ color: 'white', fontSize: '12px' }}>✓</span>
                    )}
                    {!selectedAnswers[currentQuestionIndex] && (
                      <span style={{ color: '#6B7280', fontSize: '12px', fontWeight: '600' }}>
                        {String.fromCharCode(65 + index)}
                      </span>
                    )}
                  </div>
                  {option}
                </button>
              ))}
            </div>

            {/* Navigation */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button
                onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                disabled={currentQuestionIndex === 0}
                style={{
                  padding: '12px 20px',
                  backgroundColor: currentQuestionIndex === 0 ? '#F3F4F6' : 'white',
                  color: currentQuestionIndex === 0 ? '#9CA3AF' : '#374151',
                  border: '2px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: currentQuestionIndex === 0 ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                Previous
              </button>

              {currentQuestionIndex < quizData.length - 1 ? (
                <button 
                  onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                  disabled={!selectedAnswers[currentQuestionIndex]}
                  style={{
                    padding: '12px 20px',
                    backgroundColor: selectedAnswers[currentQuestionIndex] ? '#3B82F6' : '#F3F4F6',
                    color: selectedAnswers[currentQuestionIndex] ? 'white' : '#9CA3AF',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: selectedAnswers[currentQuestionIndex] ? 'pointer' : 'not-allowed',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedAnswers[currentQuestionIndex]) {
                      e.currentTarget.style.backgroundColor = '#2563EB';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedAnswers[currentQuestionIndex]) {
                      e.currentTarget.style.backgroundColor = '#3B82F6';
                    }
                  }}
                >
                  Next Question
                </button>
              ) : (
                <button 
                  onClick={calculateScore}
                  disabled={!selectedAnswers[currentQuestionIndex]}
                  style={{
                    padding: '12px 20px',
                    backgroundColor: selectedAnswers[currentQuestionIndex] ? '#10B981' : '#F3F4F6',
                    color: selectedAnswers[currentQuestionIndex] ? 'white' : '#9CA3AF',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: selectedAnswers[currentQuestionIndex] ? 'pointer' : 'not-allowed',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (selectedAnswers[currentQuestionIndex]) {
                      e.currentTarget.style.backgroundColor = '#059669';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (selectedAnswers[currentQuestionIndex]) {
                      e.currentTarget.style.backgroundColor = '#10B981';
                    }
                  }}
                >
                  Submit Quiz
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <NodeViewWrapper className="mcq-quiz-wrapper">
      <div style={{
        padding: '24px',
        backgroundColor: '#F8FAFC',
        border: '2px dashed #CBD5E1',
        borderRadius: '16px',
        textAlign: 'center',
        margin: '16px 0'
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          backgroundColor: '#3B82F6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto'
        }}>
          <span style={{ fontSize: '28px', color: 'white' }}>?</span>
        </div>
        <h3 style={{
          fontSize: '18px',
          fontWeight: '600',
          color: '#1F2937',
          margin: '0 0 8px 0'
        }}>
          MCQ Quiz
        </h3>
        <p style={{
          fontSize: '14px',
          color: '#6B7280',
          margin: '0 0 20px 0'
        }}>
          Test your knowledge with {quizData.length} multiple choice questions
        </p>
        <button 
          onClick={startQuiz}
          style={{
            padding: '12px 32px',
            backgroundColor: '#3B82F6',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#2563EB';
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#3B82F6';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
          }}
        >
          Start Quiz
        </button>
      </div>
      {isModalOpen && renderModal()}
    </NodeViewWrapper>
  );
};

export default MCQQuizComponent;
