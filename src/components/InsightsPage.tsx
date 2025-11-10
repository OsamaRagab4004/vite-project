import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const InsightsPage: React.FC = () => {
  // State for active tab
  const [activeTab, setActiveTab] = useState<'subject' | 'chapter' | 'topic'>('subject');
  
  // State for Chapter-Level Metrics subject filter
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');

  // Available subjects
  const subjects = ['Mathematics', 'Physics', 'Computer Science', 'Literature', 'History'];

  // Chapter data by subject
  const chapterDataBySubject: Record<string, {
    chapters: string[];
    reviewSessions: number[];
    testScores: { test1: number[]; test2: number[]; test3: number[] };
    avgScoresOverTime: { week1: number[]; week2: number[]; week3: number[]; week4: number[]; week5: number[]; week6: number[] };
    learningHours: number[];
    difficultTopics: number[];
  }> = {
    'Mathematics': {
      chapters: ['Algebra', 'Geometry', 'Calculus', 'Statistics', 'Trigonometry', 'Number Theory'],
      reviewSessions: [12, 15, 8, 20, 18, 10],
      testScores: {
        test1: [85, 78, 92, 88, 75, 90],
        test2: [88, 82, 95, 90, 78, 92],
        test3: [90, 85, 93, 92, 82, 94],
      },
      avgScoresOverTime: {
        week1: [75, 78, 80, 85, 87, 88],
        week2: [77, 80, 82, 87, 89, 90],
        week3: [79, 82, 84, 89, 91, 92],
        week4: [81, 84, 86, 91, 93, 94],
        week5: [83, 86, 88, 93, 95, 96],
        week6: [85, 88, 90, 95, 97, 98],
      },
      learningHours: [15, 22, 18, 25, 20, 16],
      difficultTopics: [3, 5, 2, 7, 4, 3],
    },
    'Physics': {
      chapters: ['Mechanics', 'Thermodynamics', 'Electromagnetism', 'Optics', 'Quantum', 'Nuclear'],
      reviewSessions: [10, 12, 14, 16, 9, 11],
      testScores: {
        test1: [80, 85, 88, 82, 78, 86],
        test2: [83, 87, 90, 85, 80, 88],
        test3: [85, 89, 92, 87, 83, 90],
      },
      avgScoresOverTime: {
        week1: [70, 75, 78, 80, 82, 85],
        week2: [72, 77, 80, 82, 84, 87],
        week3: [74, 79, 82, 84, 86, 89],
        week4: [76, 81, 84, 86, 88, 91],
        week5: [78, 83, 86, 88, 90, 93],
        week6: [80, 85, 88, 90, 92, 95],
      },
      learningHours: [18, 20, 22, 19, 16, 17],
      difficultTopics: [4, 6, 5, 8, 3, 4],
    },
    'Computer Science': {
      chapters: ['Data Structures', 'Algorithms', 'Databases', 'Networks', 'OS', 'AI/ML'],
      reviewSessions: [16, 18, 12, 14, 20, 15],
      testScores: {
        test1: [90, 88, 85, 92, 87, 93],
        test2: [92, 90, 88, 94, 89, 95],
        test3: [94, 92, 90, 96, 91, 97],
      },
      avgScoresOverTime: {
        week1: [82, 85, 87, 90, 88, 92],
        week2: [84, 87, 89, 92, 90, 94],
        week3: [86, 89, 91, 94, 92, 96],
        week4: [88, 91, 93, 96, 94, 98],
        week5: [90, 93, 95, 98, 96, 99],
        week6: [92, 95, 97, 99, 98, 100],
      },
      learningHours: [20, 25, 18, 16, 22, 19],
      difficultTopics: [2, 4, 3, 5, 6, 4],
    },
    'Literature': {
      chapters: ['Poetry', 'Drama', 'Fiction', 'Non-Fiction', 'Literary Theory', 'Criticism'],
      reviewSessions: [8, 10, 12, 9, 11, 7],
      testScores: {
        test1: [82, 85, 88, 80, 83, 86],
        test2: [85, 87, 90, 83, 86, 88],
        test3: [87, 89, 92, 85, 88, 90],
      },
      avgScoresOverTime: {
        week1: [75, 78, 80, 77, 79, 82],
        week2: [77, 80, 82, 79, 81, 84],
        week3: [79, 82, 84, 81, 83, 86],
        week4: [81, 84, 86, 83, 85, 88],
        week5: [83, 86, 88, 85, 87, 90],
        week6: [85, 88, 90, 87, 89, 92],
      },
      learningHours: [12, 15, 18, 14, 16, 13],
      difficultTopics: [2, 3, 4, 2, 3, 2],
    },
    'History': {
      chapters: ['Ancient', 'Medieval', 'Renaissance', 'Modern', 'Contemporary', 'World Wars'],
      reviewSessions: [9, 11, 10, 13, 12, 15],
      testScores: {
        test1: [78, 82, 80, 85, 83, 88],
        test2: [80, 84, 83, 87, 85, 90],
        test3: [82, 86, 85, 89, 87, 92],
      },
      avgScoresOverTime: {
        week1: [70, 73, 75, 78, 76, 80],
        week2: [72, 75, 77, 80, 78, 82],
        week3: [74, 77, 79, 82, 80, 84],
        week4: [76, 79, 81, 84, 82, 86],
        week5: [78, 81, 83, 86, 84, 88],
        week6: [80, 83, 85, 88, 86, 90],
      },
      learningHours: [14, 17, 16, 20, 18, 22],
      difficultTopics: [3, 4, 3, 5, 4, 6],
    },
  };

  // Get current subject data
  const currentChapterData = chapterDataBySubject[selectedSubject];

  // Chart 1: Subject Performance Trend (Line Chart)
  const performanceTrendData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: [
      {
        label: 'Mathematics',
        data: [75, 78, 82, 85, 88, 90],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Physics',
        data: [70, 73, 75, 80, 82, 85],
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Computer Science',
        data: [80, 82, 85, 87, 89, 92],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // Chart 2: Study Time Distribution (Pie/Doughnut Chart)
  const studyTimeData = {
    labels: ['Mathematics', 'Physics', 'Computer Science', 'Literature', 'History'],
    datasets: [
      {
        data: [30, 25, 20, 15, 10],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(168, 85, 247)',
          'rgb(34, 197, 94)',
          'rgb(251, 146, 60)',
          'rgb(236, 72, 153)',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Chart 4: Session Status (Stacked Bar Chart)
  const sessionStatusData = {
    labels: ['Review Sessions', 'Test Sessions'],
    datasets: [
      {
        label: 'Completed',
        data: [45, 23],
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
      },
      {
        label: 'Scheduled',
        data: [15, 8],
        backgroundColor: 'rgba(251, 146, 60, 0.8)',
      },
    ],
  };

  // Chart 5: Subject Performance Ranking (Horizontal Bar)
  const subjectRankingData = {
    labels: ['Computer Science', 'Mathematics', 'Physics', 'Literature', 'History'],
    datasets: [
      {
        label: 'Overall Average Score',
        data: [92, 87, 85, 82, 78],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
      },
    ],
  };

  // Chart 6: Ticket Status Breakdown (Doughnut)
  const ticketStatusData = {
    labels: ['Done', 'In Work', 'Pending'],
    datasets: [
      {
        data: [45, 28, 15],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(251, 146, 60, 0.8)',
        ],
        borderColor: [
          'rgb(34, 197, 94)',
          'rgb(59, 130, 246)',
          'rgb(251, 146, 60)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
  };

  const horizontalBarOptions = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  const stackedBarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      x: {
        stacked: true,
      },
      y: {
        stacked: true,
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  // Chart 7: Procrastination Rate (Horizontal Bar Chart)
  const procrastinationRateData = {
    labels: ['Mathematics', 'Physics', 'Computer Science', 'Literature', 'History'],
    datasets: [
      {
        label: 'Procrastination Rate (%)',
        data: [30, 55, 25, 40, 60],
        backgroundColor: [
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgb(251, 146, 60)',
          'rgb(239, 68, 68)',
          'rgb(34, 197, 94)',
          'rgb(251, 146, 60)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const rateBarOptions = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top' as const,
      },
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value: any) {
            return value + '%';
          }
        }
      },
    },
  };

  // ============================================
  // CHAPTER-LEVEL METRICS CHARTS
  // ============================================

  // Chart 8: Review Sessions per Chapter
  const reviewSessionsPerChapterData = {
    labels: currentChapterData.chapters,
    datasets: [
      {
        label: 'Review Sessions Count',
        data: currentChapterData.reviewSessions,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
      },
    ],
  };

  // Chart 9: Test Scores per Chapter
  const testScoresPerChapterData = {
    labels: currentChapterData.chapters,
    datasets: [
      {
        label: 'Test 1',
        data: currentChapterData.testScores.test1,
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
      },
      {
        label: 'Test 2',
        data: currentChapterData.testScores.test2,
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
      },
      {
        label: 'Test 3',
        data: currentChapterData.testScores.test3,
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
      },
    ],
  };

  // Chart 10: Average Test Scores Over Time (Per Chapter)
  const avgChapterTestScoresData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
    datasets: currentChapterData.chapters.slice(0, 3).map((chapter, index) => {
      const colors = [
        { border: 'rgb(59, 130, 246)', bg: 'rgba(59, 130, 246, 0.1)' },
        { border: 'rgb(168, 85, 247)', bg: 'rgba(168, 85, 247, 0.1)' },
        { border: 'rgb(34, 197, 94)', bg: 'rgba(34, 197, 94, 0.1)' },
      ];
      return {
        label: chapter,
        data: [
          currentChapterData.avgScoresOverTime.week1[index],
          currentChapterData.avgScoresOverTime.week2[index],
          currentChapterData.avgScoresOverTime.week3[index],
          currentChapterData.avgScoresOverTime.week4[index],
          currentChapterData.avgScoresOverTime.week5[index],
          currentChapterData.avgScoresOverTime.week6[index],
        ],
        borderColor: colors[index].border,
        backgroundColor: colors[index].bg,
        tension: 0.4,
        fill: true,
      };
    }),
  };

  // Chart 11: Total Learning Hours per Chapter
  const learningHoursPerChapterData = {
    labels: currentChapterData.chapters,
    datasets: [
      {
        label: 'Learning Hours',
        data: currentChapterData.learningHours,
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(14, 165, 233, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(168, 85, 247)',
          'rgb(34, 197, 94)',
          'rgb(251, 146, 60)',
          'rgb(239, 68, 68)',
          'rgb(14, 165, 233)',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Chart 12: Difficult Topics Distribution
  const difficultTopicsData = {
    labels: currentChapterData.chapters,
    datasets: [
      {
        label: 'Difficult Topics Count',
        data: currentChapterData.difficultTopics,
        backgroundColor: 'rgba(239, 68, 68, 0.8)',
        borderColor: 'rgb(239, 68, 68)',
        borderWidth: 2,
      },
    ],
  };

  // ============================================
  // TOPIC METRICS CHARTS
  // ============================================

  // Chart 13: Topics Count per Subject
  const topicsPerSubjectData = {
    labels: ['Mathematics', 'Physics', 'Computer Science', 'Literature', 'History'],
    datasets: [
      {
        label: 'Total Topics',
        data: [45, 38, 52, 35, 40],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(168, 85, 247)',
          'rgb(34, 197, 94)',
          'rgb(251, 146, 60)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Chart 14: Topics Count per Chapter
  const topicsPerChapterData = {
    labels: ['Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5', 'Chapter 6'],
    datasets: [
      {
        label: 'Topics Count',
        data: [8, 12, 7, 15, 10, 9],
        backgroundColor: 'rgba(34, 197, 94, 0.8)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 2,
      },
    ],
  };

  // ============================================
  // TEST PERFORMANCE METRICS CHARTS
  // ============================================

  // Chart 21: Average Test Scores per Subject
  const avgTestScoresBySubjectData = {
    labels: ['Mathematics', 'Physics', 'Computer Science', 'Literature', 'History'],
    datasets: [
      {
        label: 'Average Test Score',
        data: [88, 82, 92, 85, 78],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgb(59, 130, 246)',
          'rgb(168, 85, 247)',
          'rgb(34, 197, 94)',
          'rgb(251, 146, 60)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Chart 22: Average Test Scores per Chapter
  const avgTestScoresByChapterData = {
    labels: ['Chapter 1', 'Chapter 2', 'Chapter 3', 'Chapter 4', 'Chapter 5', 'Chapter 6'],
    datasets: [
      {
        label: 'Average Score',
        data: [87, 81, 93, 89, 78, 91],
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
        borderColor: 'rgb(168, 85, 247)',
        borderWidth: 2,
      },
    ],
  };

  // Chart 23: Test Performance Over Time
  const testPerformanceOverTimeData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
    datasets: [
      {
        label: 'Test Performance',
        data: [72, 75, 78, 82, 85, 87, 89, 91],
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.2)',
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };


  return (
    <div className="h-screen overflow-auto bg-gray-50 dark:bg-slate-900">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Charts Insight 📊</h1>
          <p className="text-gray-600 dark:text-gray-400">Track your learning progress and performance metrics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Total Tasks</span>
              <span className="material-icons-outlined text-blue-500">assignment</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">156</h3>
            <p className="text-green-500 text-sm mt-2">+12% from last week</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Completed</span>
              <span className="material-icons-outlined text-green-500">check_circle</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">89</h3>
            <p className="text-green-500 text-sm mt-2">+8% from last week</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Study Hours</span>
              <span className="material-icons-outlined text-purple-500">schedule</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">124h</h3>
            <p className="text-green-500 text-sm mt-2">+15% from last week</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Procrastination</span>
              <span className="material-icons-outlined text-orange-500">trending_up</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">35%</h3>
            <p className="text-green-500 text-sm mt-2">-5% from last week</p>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 dark:text-gray-400 text-sm font-medium">Burnout Rate</span>
              <span className="material-icons-outlined text-red-500">local_fire_department</span>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white">42%</h3>
            <div className="mt-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400">
                Medium Risk
              </span>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('subject')}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'subject'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                <span className="material-icons-outlined text-xl">school</span>
                <span>Subject Metrics</span>
              </button>
              <button
                onClick={() => setActiveTab('chapter')}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'chapter'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                <span className="material-icons-outlined text-xl">menu_book</span>
                <span>Chapter Metrics</span>
              </button>
              <button
                onClick={() => setActiveTab('topic')}
                className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'topic'
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 hover:border-gray-300'
                }`}
              >
                <span className="material-icons-outlined text-xl">topic</span>
                <span>Topic Metrics</span>
              </button>
            </nav>
          </div>
        </div>

        {/* Subject Tab Content */}
        {activeTab === 'subject' && (
          <>
            {/* Top Performing & Need Optimization Subjects */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Best 3 Subjects */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-icons-outlined text-green-500 text-2xl">emoji_events</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Best Performing Subjects</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-green-500 text-white rounded-full font-bold text-sm">1</span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Computer Science</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Excellent progress</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">92%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Avg Score</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-green-500 text-white rounded-full font-bold text-sm">2</span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Mathematics</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Great performance</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">88%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Avg Score</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-green-500 text-white rounded-full font-bold text-sm">3</span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Literature</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Good work</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">85%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Avg Score</p>
                </div>
              </div>
            </div>
          </div>

          {/* Need Optimization Subjects */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-icons-outlined text-orange-500 text-2xl">priority_high</span>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Subjects Need Optimization</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-red-500 text-white rounded-full font-bold text-sm">!</span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">History</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Needs more focus</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">68%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Avg Score</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-orange-500 text-white rounded-full font-bold text-sm">!</span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Physics</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Room for improvement</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">75%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Avg Score</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-yellow-500 text-white rounded-full font-bold text-sm">!</span>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">Chemistry</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Increase study time</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-500">78%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Avg Score</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Subject Performance Trend (Line Chart) */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Subject Performance Trend</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Average test scores over time</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Line data={performanceTrendData} options={chartOptions} />
            </div>
          </div>

          {/* Study Time Distribution (Doughnut Chart) */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Learning Time Distribution</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Total hours by subject</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Doughnut data={studyTimeData} options={doughnutOptions} />
            </div>
          </div>

          {/* Session Status (Stacked Bar Chart) */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Session Status</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Completed vs scheduled sessions</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={sessionStatusData} options={stackedBarOptions} />
            </div>
          </div>

          {/* Subject Performance Ranking (Horizontal Bar) */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Subject Performance Ranking</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Overall average score by subject</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={subjectRankingData} options={horizontalBarOptions} />
            </div>
          </div>

          {/* Ticket Status Breakdown (Doughnut) */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Task Ticket Status</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Scrumboard ticket breakdown</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Doughnut data={ticketStatusData} options={doughnutOptions} />
            </div>
          </div>

          {/* Procrastination Rate Analysis */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Procrastination Rate</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Task delay patterns by subject</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={procrastinationRateData} options={rateBarOptions} />
            </div>
            <div className="mt-4 flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-gray-600 dark:text-gray-400">Good (&lt;30%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded"></div>
                <span className="text-gray-600 dark:text-gray-400">Fair (30-50%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-gray-600 dark:text-gray-400">Needs Work (&gt;50%)</span>
              </div>
            </div>
          </div>
        </div>
          </>
        )}

        {/* Chapter Tab Content */}
        {activeTab === 'chapter' && (
          <>
            {/* ============================================ */}
            {/* CHAPTER-LEVEL METRICS SECTION */}
            {/* ============================================ */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <span className="material-icons-outlined text-blue-500">menu_book</span>
                  Chapter-Level Metrics
                </h2>
            
            {/* Subject Selector */}
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Subject:</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium cursor-pointer"
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Subject Info Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-lg">
            <span className="material-icons-outlined text-sm">info</span>
            <span className="text-sm font-medium">
              Showing data for {currentChapterData.chapters.length} chapters in {selectedSubject}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Review Sessions per Chapter */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Review Sessions per Chapter</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Number of review sessions conducted</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={reviewSessionsPerChapterData} options={chartOptions} />
            </div>
          </div>

          {/* Test Scores per Chapter */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Test Scores per Chapter</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Individual test scores by chapter</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={testScoresPerChapterData} options={chartOptions} />
            </div>
          </div>

          {/* Average Chapter Test Scores Over Time */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Average Test Scores Over Time (Per Chapter)</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Track improvement trends within chapters</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Line data={avgChapterTestScoresData} options={chartOptions} />
            </div>
          </div>

          {/* Learning Hours per Chapter */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Total Learning Hours per Chapter</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Study time distribution across chapters</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={learningHoursPerChapterData} options={horizontalBarOptions} />
            </div>
          </div>

          {/* Difficult Topics per Chapter */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Difficult Topics Distribution</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Challenging areas for revision</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={difficultTopicsData} options={chartOptions} />
            </div>
          </div>
            </div>
          </>
        )}

        {/* Topic Tab Content */}
        {activeTab === 'topic' && (
          <>
            {/* ============================================ */}
            {/* TOPIC METRICS SECTION */}
            {/* ============================================ */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-icons-outlined text-purple-500">topic</span>
                Topic Metrics
              </h2>
            </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Topics Count per Subject */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Topics Count per Subject</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Subject complexity and topic coverage</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={topicsPerSubjectData} options={chartOptions} />
            </div>
          </div>

          {/* Topics Count per Chapter */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Topics Count per Chapter</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Content distribution within chapters</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={topicsPerChapterData} options={chartOptions} />
            </div>
              </div>
            </div>
          </>
        )}

        {/* ============================================ */}
        {/* TEST PERFORMANCE METRICS SECTION - Shown on all tabs */}
        {/* ============================================ */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <span className="material-icons-outlined text-red-500">assessment</span>
            Test Performance Metrics
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Average Test Scores by Subject */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Average Test Scores per Subject</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Identify strengths and weaknesses</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={avgTestScoresBySubjectData} options={chartOptions} />
            </div>
          </div>

          {/* Average Test Scores by Chapter */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Average Test Scores per Chapter</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Chapters needing review or reinforcement</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-64">
              <Bar data={avgTestScoresByChapterData} options={chartOptions} />
            </div>
          </div>

          {/* Test Performance Over Time */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Test Performance Over Time</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Long-term performance growth and improvement rate</p>
              </div>
              <button className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                <span className="material-icons-outlined">more_vert</span>
              </button>
            </div>
            <div className="h-80">
              <Line data={testPerformanceOverTimeData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
              <span className="material-icons-outlined text-green-500">check_circle</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">Completed "Advanced Calculus Quiz"</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">2 hours ago</p>
              </div>
              <span className="text-green-500 font-semibold">95%</span>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
              <span className="material-icons-outlined text-blue-500">assignment</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">Started "Physics Chapter 5"</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">5 hours ago</p>
              </div>
              <span className="text-blue-500 font-semibold">In Progress</span>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-slate-700 rounded-lg">
              <span className="material-icons-outlined text-purple-500">emoji_events</span>
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white">Achieved "7 Day Streak"</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Yesterday</p>
              </div>
              <span className="text-purple-500 font-semibold">🔥 7</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPage;
