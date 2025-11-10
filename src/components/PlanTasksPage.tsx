import React, { useState } from 'react';
import ModernCalendarView from './ModernCalendarView';

const PlanTasksPage: React.FC = () => {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);
  const [calendarPlanFunction, setCalendarPlanFunction] = useState<(() => void) | null>(null);
  const [planData, setPlanData] = useState({
    // Step 1 - Study Plan Selection
    selectedPlan: '',
    // Step 2 - Plan Details
    startDate: '',
    endDate: '',
    maxHoursDaily: '',
    minHoursDaily: '',
    offDays: [] as string[],
    // Step 3 - Session Settings
    sessionTime: '',
    breakDuration: '15 minutes',
    startHour: '09',
    startMinute: '00'
  });

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePlanSelect = (planType: string) => {
    setPlanData({ ...planData, selectedPlan: planType });
  };

  const addOffDay = () => {
    setPlanData({
      ...planData,
      offDays: [...planData.offDays, '']
    });
  };

  const removeOffDay = (index: number) => {
    setPlanData({
      ...planData,
      offDays: planData.offDays.filter((_, i) => i !== index)
    });
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Choose Your Study Plan</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {/* Chunk Plan */}
        <div
          onClick={() => handlePlanSelect('chunk')}
          className={`p-6 rounded-lg border-2 cursor-pointer transition-all h-full ${
            planData.selectedPlan === 'chunk'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
          }`}
        >
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="material-icons-outlined text-white">grid_view</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Chunk Plan</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">
              Focus-based study plan. Concentrate on one subject at a time for deep learning.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Deep focus</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Improved retention</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Reduced context switching</span>
            </div>
          </div>
        </div>

        {/* Alternating Plan */}
        <div
          onClick={() => handlePlanSelect('alternating')}
          className={`p-6 rounded-lg border-2 cursor-pointer transition-all h-full ${
            planData.selectedPlan === 'alternating'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
          }`}
        >
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="material-icons-outlined text-white">swap_horiz</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Alternating Plan</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">
              Variety-based study plan. Switch between subjects to keep your mind engaged.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Maintains interest</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Broad knowledge base</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Reduced burnout</span>
            </div>
          </div>
        </div>

        {/* Reactive Plan */}
        <div
          onClick={() => handlePlanSelect('reactive')}
          className={`p-6 rounded-lg border-2 cursor-pointer transition-all h-full ${
            planData.selectedPlan === 'reactive'
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
          }`}
        >
          <div className="text-center mb-4">
            <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center mx-auto mb-3">
              <span className="material-icons-outlined text-white">schedule</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Reactive Plan</h3>
            <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">
              Deadline-driven study plan. Prioritize subjects based on upcoming deadlines.
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Deadline-focused</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Flexible</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
              <span className="material-icons-outlined text-sm">check</span>
              <span>Reduced stress</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Plan Details</h2>
        <p className="text-slate-600 dark:text-slate-400">Set your overall study plan parameters</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Plan Start Date
          </label>
          <input
            type="date"
            value={planData.startDate}
            onChange={(e) => setPlanData({ ...planData, startDate: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Plan End Date
          </label>
          <input
            type="date"
            value={planData.endDate}
            onChange={(e) => setPlanData({ ...planData, endDate: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Maximum Focus Hours daily
          </label>
          <input
            type="time"
            value={planData.maxHoursDaily}
            onChange={(e) => setPlanData({ ...planData, maxHoursDaily: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Format: hours:minutes (min 30 minutes, max 12 hours)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Minimum Focus Hours daily
          </label>
          <input
            type="time"
            value={planData.minHoursDaily}
            onChange={(e) => setPlanData({ ...planData, minHoursDaily: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Format: hours:minutes (min 30 minutes, max 12 hours)
          </p>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Off Days (Optional)
        </label>
        <div className="space-y-2">
          {planData.offDays.map((day, index) => (
            <div key={index} className="flex items-center gap-2">
              <input
                type="date"
                value={day}
                onChange={(e) => {
                  const newOffDays = [...planData.offDays];
                  newOffDays[index] = e.target.value;
                  setPlanData({ ...planData, offDays: newOffDays });
                }}
                className="flex-1 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => removeOffDay(index)}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md"
              >
                <span className="material-icons-outlined text-sm">delete</span>
              </button>
            </div>
          ))}
          <button
            onClick={addOffDay}
            className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            <span className="material-icons-outlined text-sm">add</span>
            <span>Add Off Day</span>
          </button>
        </div>
       
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Session Settings</h2>
        <p className="text-slate-600 dark:text-slate-400">Configure your study session parameters</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Session Time
          </label>
          <input
            type="time"
            value={planData.sessionTime}
            onChange={(e) => setPlanData({ ...planData, sessionTime: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Format: hours:minutes (min 25 minutes)
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Break Duration
          </label>
          <select
            value={planData.breakDuration}
            onChange={(e) => setPlanData({ ...planData, breakDuration: e.target.value })}
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="5 minutes">5 minutes</option>
            <option value="10 minutes">10 minutes</option>
            <option value="15 minutes">15 minutes</option>
            <option value="20 minutes">20 minutes</option>
            <option value="30 minutes">30 minutes</option>
          </select>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Day Details</h3>
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Start Time of Day
          </label>
          <div className="flex items-center gap-2 max-w-xs">
            <select
              value={planData.startHour}
              onChange={(e) => setPlanData({ ...planData, startHour: e.target.value })}
              className="flex-1 min-w-20 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {Array.from({ length: 24 }, (_, i) => (
                <option key={i} value={String(i).padStart(2, '0')}>
                  {String(i).padStart(2, '0')}
                </option>
              ))}
            </select>
            <span className="text-slate-500 dark:text-slate-400">:</span>
            <select
              value={planData.startMinute}
              onChange={(e) => setPlanData({ ...planData, startMinute: e.target.value })}
              className="flex-1 min-w-20 px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {['00', '15', '30', '45'].map((minute) => (
                <option key={minute} value={minute}>
                  {minute}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  const handleGeneratePlan = async () => {
    setIsGeneratingPlan(true);
    
    try {
      // Simulate AI plan generation with 3 second delay
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Handle plan generation logic here - use the same functionality as the calendar's Plan with AI button
      console.log('Generated plan:', planData);
      
      // Call the calendar's Plan with AI function if available
      if (calendarPlanFunction) {
        calendarPlanFunction();
      }
      
      alert('AI plan generated successfully! Your personalized study schedule has been created.');
    } catch (error) {
      console.error('Error generating plan:', error);
      alert('Error generating plan. Please try again.');
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  const closeModal = () => {
    setIsSettingsOpen(false);
    setCurrentStep(1);
  };

  return (
    <>
      {/* Calendar View - Always Visible */}
      <ModernCalendarView 
        onSettingsClick={() => setIsSettingsOpen(true)} 
        onPlanWithAI={(planFunc) => setCalendarPlanFunction(() => planFunc)}
      />

      {/* Settings Modal */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header with Progress Bar */}
            <div className="sticky top-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-6 flex items-center justify-between">
              <div className="flex items-center gap-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Plan Settings</h2>
                
                {/* Progress Bar and Step Text */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3].map((step) => (
                      <div key={step} className="flex items-center">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                            currentStep >= step
                              ? 'bg-blue-500 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {step}
                        </div>
                        {step < 3 && (
                          <div
                            className={`w-8 h-0.5 mx-1 ${
                              currentStep > step ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-700'
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Step {currentStep} of 3
                  </p>
                </div>
              </div>
              
              <button
                onClick={closeModal}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <span className="material-icons-outlined text-slate-600 dark:text-slate-400">close</span>
              </button>
            </div>        {/* Step Content */}
        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 p-8">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-4 mt-6 pb-6">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`flex items-center gap-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              currentStep === 1
                ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                : 'bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-700 dark:hover:bg-slate-600'
            }`}
          >
            <span className="material-icons-outlined text-xs">arrow_back</span>
            <span>Previous</span>
          </button>

          {currentStep === 3 ? (
            <button
              onClick={async () => {
                await handleGeneratePlan();
                closeModal();
              }}
              disabled={isGeneratingPlan}
              className={`flex items-center gap-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                isGeneratingPlan 
                  ? 'bg-blue-400 cursor-not-allowed' 
                  : 'bg-blue-500 hover:bg-blue-600'
              } text-white`}
            >
              {isGeneratingPlan ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                  <span>Generating Plan...</span>
                </>
              ) : (
                <>
                  <span className="material-icons-outlined text-xs">psychology</span>
                  <span>Plan with AI</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={currentStep === 1 && !planData.selectedPlan}
              className={`flex items-center gap-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentStep === 1 && !planData.selectedPlan
                  ? 'bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                  : 'bg-blue-500 text-white hover:bg-blue-600'
              }`}
            >
              <span>Next Step</span>
              <span className="material-icons-outlined text-xs">arrow_forward</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )}

      {/* AI Plan Generation Loading Popup */}
      {isGeneratingPlan && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black bg-opacity-60 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl p-8 max-w-md w-full text-center">
            <div className="flex flex-col items-center gap-6">
              {/* AI Brain Animation */}
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center animate-pulse">
                  <span className="material-icons-outlined text-white text-4xl">psychology</span>
                </div>
                <div className="absolute -inset-2 border-4 border-blue-200 rounded-full animate-ping opacity-75"></div>
              </div>

              {/* Loading Text */}
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  AI is Creating Your Plan
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  Analyzing your preferences and generating a personalized study schedule...
                </p>
              </div>

              {/* Progress Animation */}
              <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>

              {/* Loading Spinner */}
              <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                <div className="animate-spin w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                <span>Please wait while we optimize your learning journey...</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PlanTasksPage;