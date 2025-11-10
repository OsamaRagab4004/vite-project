import React, { useState, useEffect, useRef, useCallback } from 'react';
import { format, startOfWeek, addDays, isBefore, isAfter, differenceInDays, isSameDay } from 'date-fns';

// Import interfaces from Tasks.tsx for consistency
export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface ArticleLink {
  title: string;
  url: string;
  description?: string;
}

export interface VideoLink {
  title: string;
  url: string;
  thumbnail?: string;
  duration?: string;
  channel?: string;
}

export interface TaskMilestone {
  id: string;
  title: string;
  completed: boolean;
  startDate?: Date;
  endDate?: Date;
  dueDate?: Date; // Keep for backward compatibility
  description: string;
  articleLinks: ArticleLink[];
  videoLinks: VideoLink[];
  checklist: ChecklistItem[];
}



// Timeline specific interfaces
interface TimelineTask {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  complexity: 'low' | 'medium' | 'high';
  color: string;
  milestones: TaskMilestone[];
}

interface MilestonePosition {
  left: number;
  width: number;
  isVisible: boolean;
  startsBeforeWeek: boolean;
  endsAfterWeek: boolean;
  actualStartDate: Date;
  actualEndDate: Date;
}



const TimelineView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'7days' | '14days'>('7days');
  const [tasks, setTasks] = useState<TimelineTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [scrollbarWidth, setScrollbarWidth] = useState(0);
  const timelineBodyRef = useRef<HTMLDivElement | null>(null);

  const updateScrollbarWidth = useCallback(() => {
    if (timelineBodyRef.current) {
      const { offsetWidth, clientWidth } = timelineBodyRef.current;
      const width = offsetWidth - clientWidth;
      setScrollbarWidth(prev => {
        const next = width > 0 ? width : 0;
        return prev === next ? prev : next;
      });
    } else {
      setScrollbarWidth(prev => (prev === 0 ? prev : 0));
    }
  }, []);

  useEffect(() => {
    updateScrollbarWidth();

    if (typeof window === 'undefined') {
      return undefined;
    }

    window.addEventListener('resize', updateScrollbarWidth);

    return () => {
      window.removeEventListener('resize', updateScrollbarWidth);
    };
  }, [updateScrollbarWidth]);

  const daysInView = viewMode === '7days' ? 7 : 14;
  const viewStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const viewEnd = addDays(viewStart, daysInView - 1);
  
  // Task color mapping based on priority
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  // Static tasks data for timeline - marketing milestones from TasksList
  const staticTimelineTasks: TimelineTask[] = [
    {
      id: 'task-1',
      title: 'Brand Positioning and Messaging',
      priority: 'high',
      complexity: 'high',
      color: getPriorityColor('high'),
      milestones: [
        {
          id: 'milestone-1',
          title: 'Market Research & Competitor Analysis',
          completed: true,
          startDate: new Date('2025-11-05'),
          endDate: new Date('2025-11-08'),
          dueDate: new Date('2025-11-08'),
          description: 'Conduct comprehensive research on target market and analyze competitor positioning strategies',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-2',
          title: 'Brand Value Proposition Development',
          completed: true,
          startDate: new Date('2025-11-08'),
          endDate: new Date('2025-11-10'),
          dueDate: new Date('2025-11-10'),
          description: 'Define unique value proposition and key brand differentiators',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-3',
          title: 'Core Messaging Framework Creation',
          completed: false,
          startDate: new Date('2025-11-10'),
          endDate: new Date('2025-11-12'),
          dueDate: new Date('2025-11-12'),
          description: 'Develop consistent messaging framework for all brand communications',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-4',
          title: 'Brand Guidelines Documentation',
          completed: false,
          startDate: new Date('2025-11-12'),
          endDate: new Date('2025-11-14'),
          dueDate: new Date('2025-11-14'),
          description: 'Create comprehensive brand guidelines and style guide',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        }
      ]
    },
    {
      id: 'task-2',
      title: 'Marketing Automation with AI Tools',
      priority: 'medium',
      complexity: 'high',
      color: getPriorityColor('medium'),
      milestones: [
        {
          id: 'milestone-5',
          title: 'AI Tool Evaluation & Selection',
          completed: true,
          startDate: new Date('2025-11-14'),
          endDate: new Date('2025-11-15'),
          dueDate: new Date('2025-11-15'),
          description: 'Research and select appropriate AI automation tools for marketing processes',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-6',
          title: 'Email Automation Workflow Setup',
          completed: false,
          startDate: new Date('2025-11-16'),
          endDate: new Date('2025-11-18'),
          dueDate: new Date('2025-11-18'),
          description: 'Implement AI-powered email marketing automation workflows',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-7',
          title: 'Social Media AI Integration',
          completed: false,
          startDate: new Date('2025-11-19'),
          endDate: new Date('2025-11-20'),
          dueDate: new Date('2025-11-20'),
          description: 'Set up AI tools for social media content creation and scheduling',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-8',
          title: 'Chatbot Implementation',
          completed: false,
          startDate: new Date('2025-11-21'),
          endDate: new Date('2025-11-22'),
          dueDate: new Date('2025-11-22'),
          description: 'Deploy AI chatbot for customer service and lead generation',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        }
      ]
    },
    {
      id: 'task-3',
      title: 'AI-Powered Customer Segmentation and Insights',
      priority: 'medium',
      complexity: 'high',
      color: getPriorityColor('medium'),
      milestones: [
        {
          id: 'milestone-9',
          title: 'Customer Data Collection Strategy',
          completed: false,
          startDate: new Date('2025-11-24'),
          endDate: new Date('2025-11-25'),
          dueDate: new Date('2025-11-25'),
          description: 'Establish data collection methods for customer segmentation analysis',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-10',
          title: 'AI Segmentation Model Training',
          completed: false,
          startDate: new Date('2025-11-26'),
          endDate: new Date('2025-11-27'),
          dueDate: new Date('2025-11-27'),
          description: 'Train AI models for automated customer segmentation based on behavior patterns',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-11',
          title: 'Insights Dashboard Development',
          completed: false,
          startDate: new Date('2025-11-28'),
          endDate: new Date('2025-11-29'),
          dueDate: new Date('2025-11-29'),
          description: 'Create interactive dashboard for visualizing customer insights and segments',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        },
        {
          id: 'milestone-12',
          title: 'Performance Analytics Setup',
          completed: false,
          startDate: new Date('2025-11-30'),
          endDate: new Date('2025-12-02'),
          dueDate: new Date('2025-12-02'),
          description: 'Implement tracking and analytics for customer segmentation performance metrics',
          articleLinks: [],
          videoLinks: [],
          checklist: []
        }
      ]
    }
  ];

  // Load static tasks instead of fetching from API
  const loadStaticTasks = () => {
    setLoading(true);
    setError(null);
    
    // Simulate loading delay for better UX
    setTimeout(() => {
      setTasks(staticTimelineTasks);
      console.log(`Loaded ${staticTimelineTasks.length} static tasks for timeline view`);
      setLoading(false);
    }, 500);
  };

  // Add CSS animation for spinner
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  // Load static tasks on component mount
  useEffect(() => {
    loadStaticTasks();
  }, []);










  const getMilestonePosition = (milestone: TaskMilestone): MilestonePosition => {
    // Use startDate and endDate if available, otherwise fallback to dueDate for single-day milestones
    const milestoneStartDate = milestone.startDate || milestone.dueDate;
    const milestoneEndDate = milestone.endDate || milestone.dueDate;
    
    if (!milestoneStartDate || !milestoneEndDate) {
      return {
        left: 0,
        width: 0,
        isVisible: false,
        startsBeforeWeek: false,
        endsAfterWeek: false,
        actualStartDate: new Date(),
        actualEndDate: new Date()
      };
    }
    
    const actualStartDate = milestoneStartDate;
    const actualEndDate = milestoneEndDate;
    
    // Normalize dates to start of day to avoid time-of-day issues
    const normalizedStart = new Date(milestoneStartDate.getFullYear(), milestoneStartDate.getMonth(), milestoneStartDate.getDate());
    const normalizedEnd = new Date(milestoneEndDate.getFullYear(), milestoneEndDate.getMonth(), milestoneEndDate.getDate());
    const normalizedViewStart = new Date(viewStart.getFullYear(), viewStart.getMonth(), viewStart.getDate());
    const normalizedViewEnd = new Date(viewEnd.getFullYear(), viewEnd.getMonth(), viewEnd.getDate());
    
    const startsBeforeWeek = isBefore(normalizedStart, normalizedViewStart);
    const endsAfterWeek = isAfter(normalizedEnd, normalizedViewEnd);
    
    // Check if milestone overlaps with current view
    const isVisible = !isAfter(normalizedStart, normalizedViewEnd) && !isBefore(normalizedEnd, normalizedViewStart);
    
    if (!isVisible) {
      return {
        left: 0,
        width: 0,
        isVisible: false,
        startsBeforeWeek,
        endsAfterWeek,
        actualStartDate,
        actualEndDate
      };
    }

    // Calculate the visible portion of the milestone
    const visibleStart = startsBeforeWeek ? normalizedViewStart : normalizedStart;
    const visibleEnd = endsAfterWeek ? normalizedViewEnd : normalizedEnd;
    
    const startOffset = differenceInDays(visibleStart, normalizedViewStart);
    const duration = differenceInDays(visibleEnd, visibleStart) + 1; // +1 to include both start and end days
    
    const left = (startOffset / daysInView) * 100;
    const width = (duration / daysInView) * 100;
    
    return {
      left: Math.max(0, left),
      width: Math.min(100 - left, width),
      isVisible: true,
      startsBeforeWeek,
      endsAfterWeek,
      actualStartDate,
      actualEndDate
    };
  };



  const navigateView = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? daysInView : -daysInView));
    setCurrentDate(newDate);
  };

  // Only show tasks that have at least one milestone visible in the current timeline
  const tasksWithVisibleMilestones = tasks.filter(task => 
    task.milestones.some(milestone => {
      const position = getMilestonePosition(milestone);
      
      // Debug logging to help identify visibility issues
      if (milestone.dueDate) {
        console.log(`Milestone "${milestone.title}" (${milestone.dueDate.toDateString()}) in ${daysInView}-day view:`, {
          dueDate: milestone.dueDate.toDateString(),
          viewStart: viewStart.toDateString(),
          viewEnd: viewEnd.toDateString(),
          isVisible: position.isVisible,
          viewMode: viewMode
        });
      }
      
      return position.isVisible;
    })
  );

  // Get all visible milestones for statistics
  const visibleMilestones = tasksWithVisibleMilestones.flatMap(task =>
    task.milestones.filter(milestone => {
      const position = getMilestonePosition(milestone);
      return position.isVisible;
    })
  );

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const rafId = window.requestAnimationFrame(updateScrollbarWidth);
    return () => window.cancelAnimationFrame(rafId);
  }, [updateScrollbarWidth, tasksWithVisibleMilestones.length, daysInView, viewMode]);

  // Loading state
  if (loading) {
    return (
      <div style={{
        padding: '24px',
        backgroundColor: '#f8fafc',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column'
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          border: '3px solid #e5e7eb',
          borderTop: '3px solid #3b82f6',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '16px'
        }}></div>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>Loading tasks...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div style={{
        padding: '24px',
        backgroundColor: '#f8fafc',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column'
      }}>
        <div style={{
          backgroundColor: '#fee2e2',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '16px',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#dc2626', margin: '0 0 8px 0' }}>Error Loading Tasks</h3>
          <p style={{ color: '#7f1d1d', margin: 0 }}>{error}</p>
        </div>
        <button
          onClick={loadStaticTasks}
          style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 16px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{
      padding: '16px',
      backgroundColor: '#f8fafc',
      height: '100vh',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
        backgroundColor: '#ffffff',
        padding: '16px 24px',
        borderRadius: '12px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
      }}>
        <div>
          <h1 style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#1f2937',
            margin: '0 0 4px 0'
          }}>
            Timeline View
          </h1>
          <p style={{
            fontSize: '14px',
            color: '#6b7280',
            margin: 0
          }}>
            Week of {format(viewStart, 'MMM d')} - {format(viewEnd, 'MMM d, yyyy')}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* View Mode Tabs */}
          <div style={{
            display: 'flex',
            backgroundColor: '#e5e7eb',
            borderRadius: '8px',
            padding: '4px'
          }}>
            <button
              onClick={() => setViewMode('7days')}
              style={{
                padding: '6px 12px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                backgroundColor: viewMode === '7days' ? '#ffffff' : 'transparent',
                color: viewMode === '7days' ? '#3b82f6' : '#4b5563',
                fontWeight: viewMode === '7days' ? '600' : '500',
                boxShadow: viewMode === '7days' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
              }}
            >
              7 Days
            </button>
            <button
              onClick={() => setViewMode('14days')}
              style={{
                padding: '6px 12px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                backgroundColor: viewMode === '14days' ? '#ffffff' : 'transparent',
                color: viewMode === '14days' ? '#3b82f6' : '#4b5563',
                fontWeight: viewMode === '14days' ? '600' : '500',
                boxShadow: viewMode === '14days' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
              }}
            >
              14 Days
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={() => navigateView('prev')}
              style={{
                padding: '8px 16px',
                backgroundColor: '#f3f4f6',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151'
              }}
            >
              ← Previous
            </button>
            <button
              onClick={() => setCurrentDate(new Date())}
              style={{
                padding: '8px 16px',
                backgroundColor: '#3b82f6',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                color: 'white'
              }}
            >
              Today
            </button>
            <button
              onClick={() => navigateView('next')}
              style={{
                padding: '8px 16px',
                backgroundColor: '#f3f4f6',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151'
              }}
            >
              Next →
            </button>
            </div>
        </div>
      </div>

      {/* Main Timeline Container */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        overflowX: 'hidden',
        overflowY: 'auto',
        flex: 1,
        display: 'flex',
        flexDirection: 'column'
      }}>
        {/* Timeline Header with Days */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '300px 1fr',
          backgroundColor: '#f8fafc',
          borderBottom: '2px solid #e2e8f0',
          overflowX: 'hidden',
          boxSizing: 'border-box'
        }}>
          {/* Task Header */}
          <div style={{
            padding: '16px 20px',
            backgroundColor: '#f1f5f9',
            borderRight: '2px solid #e2e8f0',
            fontSize: '14px',
            fontWeight: '700',
            color: '#475569',
            display: 'flex',
            alignItems: 'center',
            boxSizing: 'border-box'
          }}>
            Tasks
          </div>
          
          {/* Days Header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${daysInView}, 1fr)`,
            backgroundColor: '#f8fafc',
            overflowX: 'hidden',
            boxSizing: 'border-box',
            paddingRight: scrollbarWidth
          }}>
            {Array.from({ length: daysInView }, (_, i) => {
              const currentDay = addDays(viewStart, i);
              const isToday = isSameDay(currentDay, new Date());
              
              return (
                <div
                  key={i}
                  style={{
                    padding: '16px 8px',
                    textAlign: 'center',
                    fontSize: '13px',
                    fontWeight: '600',
                    color: isToday ? '#ffffff' : '#475569',
                    backgroundColor: isToday ? '#3b82f6' : 'transparent',
                    borderRight: i < (daysInView - 1) ? '1px solid #e2e8f0' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px',
                    position: 'relative',
                    boxSizing: 'border-box'
                  }}
                >
                  {isToday && (
                    <div style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backgroundColor: '#3b82f6',
                      opacity: 0.1,
                      zIndex: 1
                    }} />
                  )}
                  <div style={{ 
                    fontSize: '11px', 
                    color: isToday ? '#ffffff' : '#64748b',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    {format(currentDay, 'EEE')}
                  </div>
                  <div style={{ 
                    fontSize: '14px', 
                    fontWeight: '700',
                    position: 'relative',
                    zIndex: 2
                  }}>
                    {format(currentDay, 'd')}
                  </div>
                  {isToday && (
                    <div style={{
                      fontSize: '8px',
                      color: '#ffffff',
                      fontWeight: '600',
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      borderRadius: '4px',
                      padding: '1px 4px',
                      position: 'relative',
                      zIndex: 2,
                      marginTop: '2px'
                    }}>
                      TODAY
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Timeline Body */}
        <div
          ref={timelineBodyRef}
          style={{ 
          flex: 1, 
          overflowY: 'auto',
          overflowX: 'hidden',
          maxHeight: 'calc(100vh - 200px)',
          boxSizing: 'border-box'
        }}
          onScroll={updateScrollbarWidth}
        >
          {tasksWithVisibleMilestones.length === 0 ? (
            <div style={{
              padding: '60px 24px',
              textAlign: 'center',
              backgroundColor: '#ffffff',
              borderBottom: '1px solid #f1f5f9'
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>📅</div>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#374151',
                margin: '0 0 8px 0'
              }}>No Tasks This Week</h3>
              <p style={{
                color: '#6b7280',
                fontSize: '14px',
                margin: '0 0 20px 0'
              }}>
                {tasks.length === 0 
                  ? "No tasks are currently available in the timeline."
                  : "No tasks have milestones scheduled for the current timeline view. Try changing the date range or view mode."
                }
              </p>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                <button
                  onClick={loadStaticTasks}
                  style={{
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  🔄 Refresh Tasks
                </button>
                <button
                  onClick={() => setCurrentDate(new Date())}
                  style={{
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '8px 16px',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  📍 Go to Today
                </button>
              </div>
            </div>
          ) : (
            // Render tasks with all their milestones on the timeline
            tasksWithVisibleMilestones.map((task, taskIndex) => {
              return (
                <div
                  key={task.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '300px 1fr',
                    borderBottom: taskIndex < tasksWithVisibleMilestones.length - 1 ? '1px solid #e2e8f0' : 'none',
                    minHeight: '80px',
                    backgroundColor: taskIndex % 2 === 0 ? '#ffffff' : '#fbfcfd',
                    boxSizing: 'border-box'
                  }}
                >
                  {/* Task Info */}
                  <div style={{
                    padding: '20px',
                    borderRight: '2px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    backgroundColor: taskIndex % 2 === 0 ? '#ffffff' : '#fbfcfd',
                    gap: '8px',
                    boxSizing: 'border-box'
                  }}>
                    {/* Task Title */}
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#1e293b',
                      lineHeight: '1.4',
                      marginBottom: '4px'
                    }}>
                      {task.title}
                    </div>
                    
                    {/* Task Metadata */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      flexWrap: 'wrap'
                    }}>
                      {/* Priority Badge */}
                      <span style={{
                        backgroundColor: task.color,
                        color: 'white',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: '600',
                        textTransform: 'uppercase'
                      }}>
                        {task.priority}
                      </span>
                      
                      {/* Complexity Badge */}
                      <span style={{
                        backgroundColor: '#f1f5f9',
                        color: '#475569',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: '500',
                        border: '1px solid #e2e8f0'
                      }}>
                        {task.complexity} complexity
                      </span>
                      
                      {/* Milestone Count */}
                      <span style={{
                        backgroundColor: '#e0f2fe',
                        color: '#0369a1',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: '500',
                        border: '1px solid #7dd3fc'
                      }}>
                        {task.milestones.length} milestones
                      </span>
                    </div>
                  </div>

                  {/* Task Timeline with All Milestones */}
                  <div style={{
                    position: 'relative',
                    display: 'grid',
                    gridTemplateColumns: `repeat(${daysInView}, 1fr)`,
                    backgroundColor: taskIndex % 2 === 0 ? '#ffffff' : '#fbfcfd',
                    overflowX: 'hidden',
                    boxSizing: 'border-box',
                    minHeight: '80px'
                  }}>
                    {/* Grid Lines */}
                    {Array.from({ length: daysInView }, (_, i) => {
                      const currentDay = addDays(viewStart, i);
                      const isToday = isSameDay(currentDay, new Date());
                      
                      return (
                        <div
                          key={i}
                          style={{
                            borderRight: i < (daysInView - 1) ? '1px solid #e2e8f0' : 'none',
                            minHeight: '80px',
                            position: 'relative',
                            backgroundColor: isToday ? 'rgba(59, 130, 246, 0.03)' : 'transparent',
                            boxSizing: 'border-box'
                          }}
                        >
                          {isToday && (
                            <div style={{
                              position: 'absolute',
                              top: 0,
                              bottom: 0,
                              left: '50%',
                              transform: 'translateX(-50%)',
                              width: '2px',
                              backgroundColor: '#3b82f6',
                              zIndex: 5,
                              opacity: 0.5
                            }} />
                          )}
                        </div>
                      );
                    })}
                    
                    {/* All Milestones for this Task */}
                    {task.milestones.map((milestone, milestoneIndex) => {
                      const position = getMilestonePosition(milestone);
                      
                      if (!position.isVisible) return null;
                      
                      return (
                        <div
                          key={milestone.id}
                          style={{
                            position: 'absolute',
                            left: `${position.left}%`,
                            width: `${Math.max(position.width, 3)}%`,
                            top: `${20 + (milestoneIndex * 20)}px`, // Stack milestones vertically with 20px spacing
                            height: '24px',
                            backgroundColor: milestone.completed ? '#10b981' : task.color,
                            borderRadius: position.width > 8 
                              ? `${position.startsBeforeWeek ? '0' : '12px'} ${position.endsAfterWeek ? '0' : '12px'} ${position.endsAfterWeek ? '0' : '12px'} ${position.startsBeforeWeek ? '0' : '12px'}`
                              : '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: position.width > 12 ? 'flex-start' : 'center',
                            paddingLeft: position.width > 12 ? '6px' : '0',
                            color: 'white',
                            fontSize: '10px',
                            fontWeight: '600',
                            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
                            cursor: 'pointer',
                            zIndex: 10,
                            minWidth: '24px',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            overflow: 'hidden',
                            opacity: 0.9
                          }}
                          title={`${milestone.title}\n${
                            milestone.startDate && milestone.endDate 
                              ? `Duration: ${format(milestone.startDate, 'MMM d')} - ${format(milestone.endDate, 'MMM d, yyyy')}`
                              : milestone.dueDate 
                                ? `Due: ${format(milestone.dueDate, 'MMM d, yyyy')}`
                                : 'No date'
                          }\nStatus: ${milestone.completed ? 'Completed' : 'Pending'}`}
                        >
                          {position.width > 12 ? (
                            <span style={{ 
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              maxWidth: '100%'
                            }}>
                              {milestone.completed ? '✓ ' : ''}{milestone.title}
                            </span>
                          ) : (
                            milestone.completed ? '✓' : '●'
                          )}
                          
                          {/* Duration indicators for multi-day milestones */}
                          {position.startsBeforeWeek && (
                            <div style={{
                              position: 'absolute',
                              left: '-1px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              width: 0,
                              height: 0,
                              borderTop: '6px solid transparent',
                              borderBottom: '6px solid transparent',
                              borderRight: '4px solid rgba(255, 255, 255, 0.8)'
                            }} />
                          )}
                          {position.endsAfterWeek && (
                            <div style={{
                              position: 'absolute',
                              right: '-1px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              width: 0,
                              height: 0,
                              borderTop: '6px solid transparent',
                              borderBottom: '6px solid transparent',
                              borderLeft: '4px solid rgba(255, 255, 255, 0.8)'
                            }} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
};

export default TimelineView;