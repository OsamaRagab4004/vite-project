import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { MilestoneDetailPanel } from './MilestoneDetailPanel';
import TasksList from './TasksList';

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
  dueDate?: Date;
  description: string;
  articleLinks: ArticleLink[];
  videoLinks: VideoLink[];
  checklist: ChecklistItem[];
}

// API Response structures
interface APITaskResponse {
  tasks: APITaskItem[];
  total_count: number;
  success_count: number;
  error_count: number;
  retrieved_at: string;
  tasks_directory: string;
}

interface APITaskItem {
  task_data?: APITask;
  metadata?: {
    filename: string;
    filepath: string;
    file_size: number;
    created_at: string;
    modified_at: string;
    loaded_at: string;
  };
  summary?: {
    title: string;
    milestone_count: number;
    start_date: string;
    has_links: boolean;
    task_type: string;
  };
  error?: boolean;
  filename?: string;
  error_message?: string;
}

interface APITask {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  progress: number;
  priority: string;
  complexity: string;
  assignee: string;
  completed: boolean;
  isExpanded: boolean;
  milestones: APIMilestone[];
}

interface APIMilestone {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string;
  description: string;
  articleLinks: ArticleLink[];
  videoLinks: VideoLink[];
  checklist: ChecklistItem[];
}

// UI Task interfaces (transformed from API data)
interface Task {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  progress: number;
  priority: 'low' | 'medium' | 'high';
  complexity: 'low' | 'medium' | 'high';
  assignee?: string;
  milestones: TaskMilestone[];
  isExpanded: boolean;
  completed: boolean;
  // Additional metadata from API
  filename?: string;
  created_at?: Date;
  modified_at?: Date;
}

const Tasks: React.FC = () => {
  const [selectedMilestone, setSelectedMilestone] = useState<TaskMilestone | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Add CSS animation for spinner
  React.useEffect(() => {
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

  // Transform API data to UI format
  const transformAPITaskToUITask = (apiTaskItem: APITaskItem): Task | null => {
    const apiTask = apiTaskItem.task_data;
    const metadata = apiTaskItem.metadata;
    
    if (!apiTask || !metadata) {
      return null;
    }
    
    return {
      id: apiTask.id,
      title: apiTask.title,
      startDate: new Date(apiTask.startDate),
      endDate: new Date(apiTask.endDate),
      progress: apiTask.progress,
      priority: apiTask.priority as 'low' | 'medium' | 'high',
      complexity: apiTask.complexity as 'low' | 'medium' | 'high',
      assignee: apiTask.assignee || undefined,
      completed: apiTask.completed,
      isExpanded: false, // Always keep tasks collapsed on reload
      milestones: (apiTask.milestones || []).map(milestone => ({
        id: milestone.id,
        title: milestone.title,
        completed: milestone.completed,
        dueDate: milestone.dueDate ? new Date(milestone.dueDate) : undefined,
        description: milestone.description,
        articleLinks: milestone.articleLinks || [],
        videoLinks: milestone.videoLinks || [],
        checklist: milestone.checklist || []
      })),
      filename: metadata.filename,
      created_at: new Date(metadata.created_at),
      modified_at: new Date(metadata.modified_at)
    };
  };

  // Fetch tasks from API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('http://localhost:5000/tasks');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch tasks: ${response.status} ${response.statusText}`);
      }
      
      const data: APITaskResponse = await response.json();
      
      // Transform API tasks to UI format
      const transformedTasks = data.tasks
        .filter(taskItem => !taskItem.error) // Filter out error tasks
        .map(transformAPITaskToUITask)
        .filter((task): task is Task => task !== null); // Filter out null results
      
      setTasks(transformedTasks);
      console.log(`Loaded ${transformedTasks.length} tasks from API`);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Error fetching tasks:', err);
      
      // Fallback to empty array on error
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  // useEffect to fetch tasks on component mount and page refresh
  useEffect(() => {
    fetchTasks();
  }, []); // Empty dependency array means this runs once on mount

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high': return 'Hoch';
      case 'medium': return 'Mittel';
      case 'low': return 'Niedrig';
      default: return 'Niedrig';
    }
  };

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'high': return '#8b5cf6';
      case 'medium': return '#3b82f6';
      case 'low': return '#06b6d4';
      default: return '#6b7280';
    }
  };

  const toggleTaskExpansion = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, isExpanded: !task.isExpanded } : task
      )
    );
  };

  const toggleMilestone = (taskId: string, milestoneId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              milestones: task.milestones.map(milestone =>
                milestone.id === milestoneId
                  ? { ...milestone, completed: !milestone.completed }
                  : milestone
              )
            }
          : task
      )
    );
  };

  const handleMilestoneNameClick = (milestone: TaskMilestone) => {
    // Toggle: if the same milestone is already selected and panel is open, close it
    if (selectedMilestone && selectedMilestone.id === milestone.id && isModalOpen) {
      setIsModalOpen(false);
      setSelectedMilestone(null);
    } else {
      // Otherwise, open the panel with the selected milestone
      setSelectedMilestone(milestone);
      setIsModalOpen(true);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedMilestone(null);
  };

  const handleChecklistItemToggle = (milestoneId: string, itemId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task => ({
        ...task,
        milestones: task.milestones.map(milestone =>
          milestone.id === milestoneId
            ? {
                ...milestone,
                checklist: milestone.checklist.map(item =>
                  item.id === itemId
                    ? { ...item, completed: !item.completed }
                    : item
                )
              }
            : milestone
        )
      }))
    );

    // Also update the selectedMilestone state to reflect changes in the panel
    if (selectedMilestone && selectedMilestone.id === milestoneId) {
      setSelectedMilestone(prev => 
        prev ? {
          ...prev,
          checklist: prev.checklist.map(item =>
            item.id === itemId
              ? { ...item, completed: !item.completed }
              : item
          )
        } : null
      );
    }
  };

  // Loading state
  if (loading) {
    return (
      <div style={{
        padding: '24px',
        backgroundColor: '#f8fafc',
        height: '100vh',
        fontFamily: 'Inter, system-ui, sans-serif',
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
        fontFamily: 'Inter, system-ui, sans-serif',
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
          onClick={fetchTasks}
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
      padding: '24px',
      backgroundColor: '#f8fafc',
      height: '100vh',
      fontFamily: 'Inter, system-ui, sans-serif',
      overflowY: 'auto',
      overflowX: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        marginBottom: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end'
      }}>
        <div>
          <h1 style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#1f2937',
            margin: 0,
            marginBottom: '8px'
          }}>
            Tasks Overview
          </h1>
          <p style={{
            color: '#6b7280',
            fontSize: '14px',
            margin: 0
          }}>
            Manage your project tasks and track milestone progress ({tasks.length} tasks loaded)
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {/* View Toggle */}
          <div style={{
            backgroundColor: '#f3f4f6',
            borderRadius: '8px',
            padding: '4px',
            display: 'flex'
          }}>
            <button
              onClick={() => setViewMode('grid')}
              style={{
                backgroundColor: viewMode === 'grid' ? '#ffffff' : 'transparent',
                color: viewMode === 'grid' ? '#1f2937' : '#6b7280',
                border: 'none',
                borderRadius: '6px',
                padding: '6px 12px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                boxShadow: viewMode === 'grid' ? '0 1px 2px rgba(0, 0, 0, 0.05)' : 'none'
              }}
            >
              📊 Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{
                backgroundColor: viewMode === 'list' ? '#ffffff' : 'transparent',
                color: viewMode === 'list' ? '#1f2937' : '#6b7280',
                border: 'none',
                borderRadius: '6px',
                padding: '6px 12px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                boxShadow: viewMode === 'list' ? '0 1px 2px rgba(0, 0, 0, 0.05)' : 'none'
              }}
            >
              📋 List
            </button>
          </div>
          
          <button
            onClick={fetchTasks}
            disabled={loading}
            style={{
              backgroundColor: '#10b981',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '14px',
              opacity: loading ? 0.6 : 1
            }}
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Tasks Content */}
      {viewMode === 'list' ? (
        <TasksList 
          onTaskClick={(task) => {
            console.log('Task clicked:', task.title);
            // You can add custom logic here when a task is clicked
          }}
        />
      ) : (
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.06)',
          overflow: 'hidden',
          border: '1px solid #f1f5f9'
        }}>
        {/* Tasks Table */}
        {/* Table Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 120px 100px 80px 80px',
          padding: '20px 24px',
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #f1f5f9',
          fontSize: '11px',
          fontWeight: '700',
          color: '#64748b',
          textTransform: 'uppercase',
          letterSpacing: '0.8px'
        }}>
          <div>Name</div>
          <div style={{ textAlign: 'center' }}>Complexity</div>
          <div style={{ textAlign: 'center' }}>Due date</div>
          <div style={{ textAlign: 'center' }}>Priority</div>
          <div style={{ textAlign: 'center' }}>Progress</div>
        </div>

        {/* Task Rows */}
        {tasks.length === 0 ? (
          <div style={{
            padding: '60px 24px',
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #f1f5f9'
          }}>
            <div style={{
              fontSize: '48px',
              marginBottom: '16px'
            }}>📋</div>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#374151',
              margin: '0 0 8px 0'
            }}>No Tasks Found</h3>
            <p style={{
              color: '#6b7280',
              fontSize: '14px',
              margin: '0 0 20px 0'
            }}>
              There are no tasks available at the moment. Create a new task through the chat interface.
            </p>
            <button
              onClick={fetchTasks}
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
          </div>
        ) : (
          tasks.map((task, taskIndex) => (
          <React.Fragment key={task.id}>
            {/* Main Task Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 120px 100px 80px 80px',
                padding: '20px 24px',
                borderBottom: taskIndex < tasks.length - 1 || task.isExpanded ? '1px solid #f8fafc' : 'none',
                backgroundColor: '#ffffff',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f9fafb';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.transform = 'translateY(0px)';
              }}
              onClick={() => toggleTaskExpansion(task.id)}
            >
              {/* Task Name */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  minWidth: '24px'
                }}>
                  <span style={{
                    fontSize: '12px',
                    color: '#64748b',
                    cursor: 'pointer',
                    userSelect: 'none',
                    transform: task.isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                    transition: 'all 0.2s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px',
                    height: '20px',
                    borderRadius: '4px',
                    backgroundColor: task.isExpanded ? '#f1f5f9' : 'transparent'
                  }}>
                    ▶
                  </span>
                </div>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px'
                }}>
                  <span style={{
                    fontSize: '15px',
                    fontWeight: '600',
                    color: '#0f172a',
                    lineHeight: '1.2'
                  }}>
                    {task.title}
                  </span>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span style={{
                      fontSize: '12px',
                      color: task.completed ? '#10b981' : '#64748b',
                      fontWeight: '500'
                    }}>
                      {task.completed ? '✓ Completed' : `${task.progress}% Complete`}
                    </span>
                    <span style={{
                      fontSize: '11px',
                      color: '#94a3b8',
                      fontWeight: '400'
                    }}>
                      • {task.milestones.length} milestones
                    </span>
                  </div>
                </div>
              </div>

              {/* Complexity */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{
                  fontSize: '10px',
                  fontWeight: '700',
                  color: 'white',
                  backgroundColor: getComplexityColor(task.complexity),
                  padding: '6px 10px',
                  borderRadius: '16px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}>
                  {task.complexity}
                </span>
              </div>

              {/* Due Date */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{
                  fontSize: '12px',
                  color: '#6b7280',
                  fontWeight: '500'
                }}>
                  {format(task.endDate, 'MMM d')}
                </span>
              </div>

              {/* Priority */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{
                  fontSize: '10px',
                  fontWeight: '700',
                  color: 'white',
                  backgroundColor: getPriorityColor(task.priority),
                  padding: '6px 10px',
                  borderRadius: '16px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}>
                  {getPriorityLabel(task.priority)}
                </span>
              </div>

              {/* Progress */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}>
                <div style={{
                  width: '64px',
                  height: '8px',
                  backgroundColor: '#f1f5f9',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  position: 'relative',
                  boxShadow: 'inset 0 1px 2px rgba(0, 0, 0, 0.05)'
                }}>
                  <div style={{
                    width: `${task.progress}%`,
                    height: '100%',
                    background: task.progress === 100 
                      ? 'linear-gradient(90deg, #10b981, #059669)' 
                      : task.progress >= 75 
                        ? 'linear-gradient(90deg, #3b82f6, #2563eb)' 
                        : task.progress >= 50 
                          ? 'linear-gradient(90deg, #f59e0b, #d97706)' 
                          : 'linear-gradient(90deg, #ef4444, #dc2626)',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.1)'
                  }} />
                </div>
                <span style={{
                  fontSize: '11px',
                  fontWeight: '600',
                  color: '#64748b'
                }}>
                  {task.progress}%
                </span>
              </div>
            </div>

            {/* Milestones */}
            {task.isExpanded && task.milestones.map((milestone, milestoneIndex) => (
              <div
                key={milestone.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 120px 100px 80px 80px',
                  padding: '16px 24px 16px 60px',
                  borderBottom: milestoneIndex < task.milestones.length - 1 ? '1px solid #f8fafc' : taskIndex < tasks.length - 1 ? '1px solid #f1f5f9' : 'none',
                  backgroundColor: '#fbfcfd',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  borderLeft: '3px solid transparent'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f0f4f8';
                  e.currentTarget.style.borderLeftColor = milestone.completed ? '#10b981' : '#3b82f6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#fbfcfd';
                  e.currentTarget.style.borderLeftColor = 'transparent';
                }}
                onClick={() => {
                  handleMilestoneNameClick(milestone);
                }}
              >
                {/* Milestone Name */}
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}>
                  <div 
                    style={{
                      width: '18px',
                      height: '18px',
                      minWidth: '18px',
                      minHeight: '18px',
                      maxWidth: '18px',
                      maxHeight: '18px',
                      borderRadius: '3px',
                      backgroundColor: milestone.completed ? '#10b981' : '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: milestone.completed ? '2px solid #10b981' : '2px solid #d1d5db',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: milestone.completed ? '0 2px 4px rgba(16, 185, 129, 0.2)' : 'none',
                      flexShrink: 0,
                      marginTop: '1px'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMilestone(task.id, milestone.id);
                    }}
                  >
                    {milestone.completed && (
                      <span style={{ color: 'white', fontSize: '12px', fontWeight: 'bold' }}>✓</span>
                    )}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: milestone.completed ? '400' : '500',
                      color: milestone.completed ? '#64748b' : '#1e293b',
                      textDecoration: milestone.completed ? 'line-through' : 'none',
                      lineHeight: '1.3',
                      margin: 0
                    }}>
                      {milestone.title}
                    </div>
                    {milestone.description && (
                      <div style={{
                        fontSize: '12px',
                        color: '#94a3b8',
                        marginTop: '3px',
                        fontWeight: '400'
                      }}>
                        {milestone.description}
                      </div>
                    )}
                  </div>
                </div>

                {/* Empty complexity cell for milestones */}
                <div></div>

                {/* Due Date */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{
                    fontSize: '11px',
                    color: '#64748b',
                    fontWeight: '500',
                    padding: '3px 6px',
                    backgroundColor: '#f8fafc',
                    borderRadius: '6px',
                    border: '1px solid #f1f5f9'
                  }}>
                    {milestone.dueDate ? format(milestone.dueDate, 'MMM d') : 'No date'}
                  </span>
                </div>

                {/* Empty priority and progress cells for milestones */}
                <div></div>
                <div></div>
              </div>
            ))}
          </React.Fragment>
        )))}
        </div>
      )}

      {/* Summary Stats */}
      <div style={{
        marginTop: '24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '16px'
      }}>
        <div style={{
          backgroundColor: '#ffffff',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          textAlign: 'center',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#3b82f6',
            marginBottom: '4px'
          }}>
            {tasks.length}
          </div>
          <div style={{
            fontSize: '12px',
            color: '#6b7280',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Total Tasks
          </div>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          textAlign: 'center',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#10b981',
            marginBottom: '4px'
          }}>
            {tasks.flatMap(t => t.milestones).filter(m => m.completed).length}
          </div>
          <div style={{
            fontSize: '12px',
            color: '#6b7280',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Completed Milestones
          </div>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          textAlign: 'center',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#ef4444',
            marginBottom: '4px'
          }}>
            {tasks.filter(t => t.priority === 'high').length}
          </div>
          <div style={{
            fontSize: '12px',
            color: '#6b7280',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            High Priority
          </div>
        </div>

        <div style={{
          backgroundColor: '#ffffff',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          textAlign: 'center',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#6b7280',
            marginBottom: '4px'
          }}>
            {Math.round(tasks.reduce((acc, task) => acc + task.progress, 0) / tasks.length)}%
          </div>
          <div style={{
            fontSize: '12px',
            color: '#6b7280',
            fontWeight: '500',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Avg Progress
          </div>
        </div>
      </div>
      
      <MilestoneDetailPanel
        milestone={selectedMilestone}
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onChecklistItemToggle={handleChecklistItemToggle}
      />
    </div>
  );
};

export default Tasks;