import React, { useState } from 'react';
import { Task } from './PendingTasksPage';

interface TwoStepTaskModalProps {
  task: Task;
  onSave: (task: Task) => void;
  onClose: () => void;
}

const TwoStepTaskModal: React.FC<TwoStepTaskModalProps> = ({ task, onSave, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [enableReviewSessions, setEnableReviewSessions] = useState(false);
  const [formData, setFormData] = useState({
    id: task.id,
    name: task.name,
    priority: task.priority,
    complexity: task.complexity,
    deadline: task.deadline,
    description: '',
    // Step 1 - Learning Settings
    level: 'beginner',
    reviewStyle: 'questions',
    reviewSpeed: 'basics',
    // Step 2 - Learning Methods & Questions
    learningMethods: {
      mindMap: false,
      stepByStep: false,
      learnFromMistakes: false,
      definitions: false,
      memoryWithImages: false,
      visualImages: false,
      audioSummaries: false,
      practicalExamples: false
    },
    questionTypes: {
      multipleChoice: false,
      fillIn: false,
      writing: false
    }
  });

  const handleNext = () => {
    console.log('handleNext called, setting currentStep to 2');
    setCurrentStep(2);
  };

  const handleBack = () => {
    setCurrentStep(1);
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert('Please enter a task name');
      return;
    }
    onSave({
      id: formData.id,
      name: formData.name,
      priority: formData.priority,
      complexity: formData.complexity,
      deadline: formData.deadline
    });
  };

  const renderStep1 = () => (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Task Learning Settings</h3>
        <p className="text-slate-600 dark:text-slate-400">Customize your learning experience for this task</p>
      </div>
      {/* Enable/Disable review sessions */}
      <div className="flex items-center gap-3">
        <input
          id="enableReviewSessions"
          type="checkbox"
          checked={enableReviewSessions}
          onChange={(e) => setEnableReviewSessions(e.target.checked)}
          className="w-4 h-4 rounded border-slate-300 text-emerald-500 focus:ring-emerald-400"
        />
        <label htmlFor="enableReviewSessions" className="text-sm text-slate-700 dark:text-slate-300">
          Enable review sessions
        </label>
      </div>
      
      {/* Wrap all three review sections in a container that can be disabled */}
      <div className={`space-y-8 transition-opacity duration-200 ${!enableReviewSessions ? 'opacity-50 pointer-events-none' : ''}`}>
      
      {/* 1. Choose The Level */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="flex items-center justify-center w-6 h-6 bg-emerald-500 text-white rounded-full text-sm font-bold">1</span>
          <h4 className="text-lg font-semibold text-slate-800 dark:text-white">Choose The Level – How deep do you want to go?</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="cursor-pointer">
            <input
              type="radio"
              name="level"
              value="beginner"
              checked={formData.level === 'beginner'}
              onChange={(e) => setFormData({...formData, level: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.level === 'beginner' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Beginner</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Start with the basics and build a strong foundation.</p>
            </div>
          </label>
          
          <label className="cursor-pointer">
            <input
              type="radio"
              name="level"
              value="intermediate"
              checked={formData.level === 'intermediate'}
              onChange={(e) => setFormData({...formData, level: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.level === 'intermediate' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Intermediate</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Go deeper and strengthen specific skills.</p>
            </div>
          </label>
          
          <label className="cursor-pointer">
            <input
              type="radio"
              name="level"
              value="expert"
              checked={formData.level === 'expert'}
              onChange={(e) => setFormData({...formData, level: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.level === 'expert' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Expert</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Master the topic and apply it like a pro.</p>
            </div>
          </label>
        </div>
      </div>

      {/* 2. Pick Your Review Style */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="flex items-center justify-center w-6 h-6 bg-emerald-500 text-white rounded-full text-sm font-bold">2</span>
          <h4 className="text-lg font-semibold text-slate-800 dark:text-white">Pick Your Review Style (Optional) – How do you want to learn?</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="cursor-pointer">
            <input
              type="radio"
              name="reviewStyle"
              value="questions"
              checked={formData.reviewStyle === 'questions'}
              onChange={(e) => setFormData({...formData, reviewStyle: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.reviewStyle === 'questions' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Learn by Solving Questions</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Practice with questions and exercises.</p>
            </div>
          </label>
          
          <label className="cursor-pointer">
            <input
              type="radio"
              name="reviewStyle"
              value="notes"
              checked={formData.reviewStyle === 'notes'}
              onChange={(e) => setFormData({...formData, reviewStyle: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.reviewStyle === 'notes' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Review Notes Only</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Go over notes and flashcards to refresh your memory.</p>
            </div>
          </label>
          
          <label className="cursor-pointer">
            <input
              type="radio"
              name="reviewStyle"
              value="mix"
              checked={formData.reviewStyle === 'mix'}
              onChange={(e) => setFormData({...formData, reviewStyle: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.reviewStyle === 'mix' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Mix Review and Practice</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Review materials and solve problems together.</p>
            </div>
          </label>
        </div>
      </div>

      {/* 3. Set Your Review Speed */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="flex items-center justify-center w-6 h-6 bg-emerald-500 text-white rounded-full text-sm font-bold">3</span>
          <h4 className="text-lg font-semibold text-slate-800 dark:text-white">How often do you want to review?</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="cursor-pointer">
            <input
              type="radio"
              name="reviewSpeed"
              value="basics"
              checked={formData.reviewSpeed === 'basics'}
              onChange={(e) => setFormData({...formData, reviewSpeed: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.reviewSpeed === 'basics' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Light</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Light and steady — learn at an easy pace.</p>
            </div>
          </label>
          
          <label className="cursor-pointer">
            <input
              type="radio"
              name="reviewSpeed"
              value="intermediate"
              checked={formData.reviewSpeed === 'intermediate'}
              onChange={(e) => setFormData({...formData, reviewSpeed: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.reviewSpeed === 'intermediate' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Regular</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Regular sessions to keep good progress.</p>
            </div>
          </label>
          
          <label className="cursor-pointer">
            <input
              type="radio"
              name="reviewSpeed"
              value="intensive"
              checked={formData.reviewSpeed === 'intensive'}
              onChange={(e) => setFormData({...formData, reviewSpeed: e.target.value})}
              disabled={!enableReviewSessions}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg transition-all h-24 ${
              formData.reviewSpeed === 'intensive' 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <h5 className="font-semibold text-slate-800 dark:text-white mb-2">Intensive</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">Learn more often for faster improvement.</p>
            </div>
          </label>
        </div>
      </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">Customize Your Learning Experience</h3>
      </div>

      {/* Learning Methods Section */}
      <div className="space-y-6">
        <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">1. Learning Methods</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Mind Map */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="mindMap"
              checked={formData.learningMethods?.mindMap || false}
              onChange={(e) => setFormData({
                ...formData, 
                learningMethods: {
                  ...formData.learningMethods,
                  mindMap: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.learningMethods?.mindMap 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">🗺</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Mind Map</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Visual diagrams to organize information and connect concepts for enhanced recall.</p>
            </div>
          </label>

          {/* Step-by-Step Explanation */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="stepByStep"
              checked={formData.learningMethods?.stepByStep || false}
              onChange={(e) => setFormData({
                ...formData, 
                learningMethods: {
                  ...formData.learningMethods,
                  stepByStep: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.learningMethods?.stepByStep 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">📋</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Step-by-Step Explanation</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Detailed breakdown of complex processes, ideal for procedural learning.</p>
            </div>
          </label>

          {/* Learn from Mistakes */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="learnFromMistakes"
              checked={formData.learningMethods?.learnFromMistakes || false}
              onChange={(e) => setFormData({
                ...formData, 
                learningMethods: {
                  ...formData.learningMethods,
                  learnFromMistakes: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.learningMethods?.learnFromMistakes 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">❌</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Learn from Mistakes</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Learn about the most common mistakes so you can avoid them.</p>
            </div>
          </label>

          {/* Definitions & Jargon */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="definitions"
              checked={formData.learningMethods?.definitions || false}
              onChange={(e) => setFormData({
                ...formData, 
                learningMethods: {
                  ...formData.learningMethods,
                  definitions: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.learningMethods?.definitions 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">📖</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Definitions & Jargon</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Glossary of key terms and specialized vocabulary for clarity.</p>
            </div>
          </label>

          {/* Memory with Images */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="memoryWithImages"
              checked={formData.learningMethods?.memoryWithImages || false}
              onChange={(e) => setFormData({
                ...formData, 
                learningMethods: {
                  ...formData.learningMethods,
                  memoryWithImages: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.learningMethods?.memoryWithImages 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">🖼</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Memory with Images</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Connect ideas with pictures to help them stick in your memory.</p>
            </div>
          </label>

          {/* Visual Images */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="visualImages"
              checked={formData.learningMethods?.visualImages || false}
              onChange={(e) => setFormData({
                ...formData, 
                learningMethods: {
                  ...formData.learningMethods,
                  visualImages: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.learningMethods?.visualImages 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">👁</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Visual Images</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Relevant images and diagrams to illustrate abstract ideas.</p>
            </div>
          </label>

          {/* Audio Summaries */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="audioSummaries"
              checked={formData.learningMethods?.audioSummaries || false}
              onChange={(e) => setFormData({
                ...formData, 
                learningMethods: {
                  ...formData.learningMethods,
                  audioSummaries: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.learningMethods?.audioSummaries 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">🎧</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Audio Summaries</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Concise audio recaps for on-the-go review and auditory learners.</p>
            </div>
          </label>

          {/* Practical Examples */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="practicalExamples"
              checked={formData.learningMethods?.practicalExamples || false}
              onChange={(e) => setFormData({
                ...formData, 
                learningMethods: {
                  ...formData.learningMethods,
                  practicalExamples: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.learningMethods?.practicalExamples 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">💡</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Practical Examples</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Learn from real-life cases that show how each concept is used.</p>
            </div>
          </label>
        </div>
      </div>

      {/* Questions Section */}
      <div className="space-y-6">
        <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">2. Questions</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Multiple Choice Questions */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="multipleChoice"
              checked={formData.questionTypes?.multipleChoice || false}
              onChange={(e) => setFormData({
                ...formData, 
                questionTypes: {
                  ...formData.questionTypes,
                  multipleChoice: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.questionTypes?.multipleChoice 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-sm font-bold">MC</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Multiple Choice Questions</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Assess understanding with a selection of options.</p>
            </div>
          </label>

          {/* Fill-in Questions */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="fillIn"
              checked={formData.questionTypes?.fillIn || false}
              onChange={(e) => setFormData({
                ...formData, 
                questionTypes: {
                  ...formData.questionTypes,
                  fillIn: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.questionTypes?.fillIn 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg font-bold">T</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Fill-in Questions</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Reinforce recall by completing sentences or phrases.</p>
            </div>
          </label>

          {/* Writing Questions */}
          <label className="cursor-pointer block">
            <input
              type="checkbox"
              name="writing"
              checked={formData.questionTypes?.writing || false}
              onChange={(e) => setFormData({
                ...formData, 
                questionTypes: {
                  ...formData.questionTypes,
                  writing: e.target.checked
                }
              })}
              className="sr-only"
            />
            <div className={`p-4 border-2 rounded-lg h-28 ${
              formData.questionTypes?.writing 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
            }`}>
              <div className="flex items-center gap-2 mb-2 pointer-events-none">
                <span className="text-slate-700 dark:text-slate-300 text-lg">✏</span>
                <h5 className="font-semibold text-slate-800 dark:text-white">Writing Questions</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 pointer-events-none">Encourage critical thinking and elaborate responses.</p>
            </div>
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-slate-900 rounded-lg p-8 w-full max-w-4xl mx-4 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-semibold text-slate-800 dark:text-white">
              {currentStep === 1 ? 'Task Settings' : 'Task Details'}
            </h3>
            <span className="text-sm text-slate-500 dark:text-slate-400">
              Step {currentStep} of 2
            </span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
            <span className="material-icons-outlined">close</span>
          </button>
        </div>

        {/* Progress indicator */}
        <div className="flex mb-6">
          <div className="flex-1">
            <div className={`h-2 rounded-full ${currentStep >= 1 ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`}></div>
          </div>
          <div className="w-2"></div>
          <div className="flex-1">
            <div className={`h-2 rounded-full ${currentStep >= 2 ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`}></div>
          </div>
        </div>
        
        <div className="space-y-4">
          {currentStep === 1 ? renderStep1() : renderStep2()}
          
          <div className="flex gap-3 pt-4">
            {currentStep === 1 ? (
              <>
                <button 
                  type="button" 
                  onClick={onClose} 
                  className="flex-1 py-2 px-4 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="button"
                  onClick={() => {
                    console.log('Next button clicked!');
                    handleNext();
                  }}
                  className="flex-1 py-2 px-4 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition-colors font-medium"
                >
                  Next
                </button>
              </>
            ) : (
              <>
                <button 
                  type="button" 
                  onClick={handleBack}
                  className="flex-1 py-2 px-4 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-md hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors font-medium"
                >
                  Back
                </button>
                <button 
                  type="button" 
                  onClick={handleSubmit}
                  className="flex-1 py-2 px-4 bg-emerald-500 text-white rounded-md hover:bg-emerald-600 transition-colors font-medium"
                >
                  Save
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TwoStepTaskModal;