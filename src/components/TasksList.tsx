import React, { useState } from 'react';
import { format } from 'date-fns';

export interface TaskMilestone {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: Date;
  description: string;
}

export interface Task {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  progress: number;
  priority: 'low' | 'medium' | 'high';
  complexity: 'low' | 'medium' | 'high';
  assignee?: string;
  completed: boolean;
  description?: string;
  status: 'not-started' | 'in-progress' | 'completed' | 'on-hold';
  isExpanded: boolean;
  milestones: TaskMilestone[];
}

// Static task data - organized by marketing categories from ModernCalendarView
const staticTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Brand Positioning and Messaging',
    startDate: new Date('2025-11-08'),
    endDate: new Date('2025-11-14'),
    progress: 50,
    priority: 'high',
    complexity: 'high',
    assignee: 'Marketing Team',
    completed: false,
    description: 'Develop comprehensive brand positioning strategy and messaging framework.',
    status: 'in-progress',
    isExpanded: false,
    milestones: [
      {
        id: 'milestone-1',
        title: 'Market Research & Competitor Analysis',
        completed: true,
        dueDate: new Date('2025-11-08'),
        description: 'Conduct comprehensive research on target market and analyze competitor positioning strategies'
      },
      {
        id: 'milestone-2',
        title: 'Brand Value Proposition Development',
        completed: true,
        dueDate: new Date('2025-11-10'),
        description: 'Define unique value proposition and key brand differentiators'
      },
      {
        id: 'milestone-3',
        title: 'Core Messaging Framework Creation',
        completed: false,
        dueDate: new Date('2025-11-12'),
        description: 'Develop consistent messaging framework for all brand communications'
      },
      {
        id: 'milestone-4',
        title: 'Brand Guidelines Documentation',
        completed: false,
        dueDate: new Date('2025-11-14'),
        description: 'Create comprehensive brand guidelines and style guide'
      }
    ]
  },
  {
    id: 'task-2',
    title: 'Marketing Automation with AI Tools',
    startDate: new Date('2025-11-15'),
    endDate: new Date('2025-11-22'),
    progress: 25,
    priority: 'medium',
    complexity: 'high',
    assignee: 'Tech Team',
    completed: false,
    description: 'Implement AI-powered marketing automation tools and workflows.',
    status: 'in-progress',
    isExpanded: false,
    milestones: [
      {
        id: 'milestone-5',
        title: 'AI Tool Evaluation & Selection',
        completed: true,
        dueDate: new Date('2025-11-15'),
        description: 'Research and select appropriate AI automation tools for marketing processes'
      },
      {
        id: 'milestone-6',
        title: 'Email Automation Workflow Setup',
        completed: false,
        dueDate: new Date('2025-11-18'),
        description: 'Implement AI-powered email marketing automation workflows'
      },
      {
        id: 'milestone-7',
        title: 'Social Media AI Integration',
        completed: false,
        dueDate: new Date('2025-11-20'),
        description: 'Set up AI tools for social media content creation and scheduling'
      },
      {
        id: 'milestone-8',
        title: 'Chatbot Implementation',
        completed: false,
        dueDate: new Date('2025-11-22'),
        description: 'Deploy AI chatbot for customer service and lead generation'
      }
    ]
  },
  {
    id: 'task-3',
    title: 'AI-Powered Customer Segmentation and Insights',
    startDate: new Date('2025-11-25'),
    endDate: new Date('2025-12-02'),
    progress: 0,
    priority: 'medium',
    complexity: 'high',
    assignee: 'Data Team',
    completed: false,
    description: 'Develop AI-driven customer segmentation and insights platform.',
    status: 'not-started',
    isExpanded: false,
    milestones: [
      {
        id: 'milestone-9',
        title: 'Customer Data Collection Strategy',
        completed: false,
        dueDate: new Date('2025-11-25'),
        description: 'Establish data collection methods for customer segmentation analysis'
      },
      {
        id: 'milestone-10',
        title: 'AI Segmentation Model Training',
        completed: false,
        dueDate: new Date('2025-11-27'),
        description: 'Train AI models for automated customer segmentation based on behavior patterns'
      },
      {
        id: 'milestone-11',
        title: 'Insights Dashboard Development',
        completed: false,
        dueDate: new Date('2025-11-29'),
        description: 'Create interactive dashboard for visualizing customer insights and segments'
      },
      {
        id: 'milestone-12',
        title: 'Performance Analytics Setup',
        completed: false,
        dueDate: new Date('2025-12-02'),
        description: 'Implement tracking and analytics for customer segmentation performance metrics'
      }
    ]
  }
];

interface TasksListProps {
  onTaskClick?: (task: Task) => void;
  onTaskUpdate?: (updatedTask: Task) => void;
  showSearch?: boolean;
  showFilters?: boolean;
}

const TasksList: React.FC<TasksListProps> = ({
  onTaskClick,
  onTaskUpdate,
  showSearch = true,
  showFilters = true
}) => {
  const [tasks, setTasks] = useState<Task[]>(staticTasks);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'title' | 'priority' | 'dueDate' | 'progress'>('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  // Toggle task expansion
  const toggleTaskExpansion = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, isExpanded: !task.isExpanded } : task
      )
    );
  };

  // Toggle milestone completion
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

  // Filter and sort tasks
  const filteredAndSortedTasks = tasks
    .filter(task => {
      const searchLower = searchTerm.toLowerCase();
      const matchesTaskTitle = task.title.toLowerCase().includes(searchLower);
      const matchesAssignee = task.assignee && task.assignee.toLowerCase().includes(searchLower);
      const matchesMilestone = task.milestones.some(milestone => 
        milestone.title.toLowerCase().includes(searchLower) ||
        milestone.description.toLowerCase().includes(searchLower)
      );
      
      const matchesSearch = matchesTaskTitle || matchesAssignee || matchesMilestone;
      const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
      const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
      
      return matchesSearch && matchesPriority && matchesStatus;
    })
    .sort((a, b) => {
      let compareValue = 0;
      
      switch (sortBy) {
        case 'title':
          compareValue = a.title.localeCompare(b.title);
          break;
        case 'priority':
          const priorityOrder = { 'high': 3, 'medium': 2, 'low': 1 };
          compareValue = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
        case 'dueDate':
          compareValue = a.endDate.getTime() - b.endDate.getTime();
          break;
        case 'progress':
          compareValue = a.progress - b.progress;
          break;
        default:
          compareValue = 0;
      }
      
      return sortOrder === 'asc' ? compareValue : -compareValue;
    });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10b981';
      case 'in-progress': return '#3b82f6';
      case 'on-hold': return '#f59e0b';
      case 'not-started': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const handleTaskToggle = (task: Task) => {
    const isMarkingAsDone = !task.completed;
    
    const updatedTask: Task = {
      ...task,
      completed: isMarkingAsDone,
      status: isMarkingAsDone ? 'completed' as const : 'not-started' as const,
      // Mark all milestones as completed when task is marked as done
      milestones: isMarkingAsDone 
        ? task.milestones.map(milestone => ({ ...milestone, completed: true }))
        : task.milestones
    };
    
    // Update local state
    setTasks(prevTasks => 
      prevTasks.map(t => t.id === task.id ? updatedTask : t)
    );
    
    // Also call the optional callback if provided
    if (onTaskUpdate) {
      onTaskUpdate(updatedTask);
    }
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
      border: '1px solid #e5e7eb',
      overflow: 'hidden'
    }}>
      {/* Header with Search and Filters */}
      {(showSearch || showFilters) && (
        <div style={{
          padding: '20px',
          borderBottom: '1px solid #e5e7eb',
          backgroundColor: '#f9fafb'
        }}>
          <div style={{
            display: 'flex',
            gap: '16px',
            alignItems: 'center',
            flexWrap: 'wrap'
          }}>
            {showSearch && (
              <div style={{ flex: 1, minWidth: '200px' }}>
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#ffffff'
                  }}
                />
              </div>
            )}
            
            {showFilters && (
              <>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <option value="all">All Priorities</option>
                  <option value="high">High Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="low">Low Priority</option>
                </select>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <option value="all">All Status</option>
                  <option value="not-started">Not Started</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="on-hold">On Hold</option>
                </select>

                <select
                  value={`${sortBy}-${sortOrder}`}
                  onChange={(e) => {
                    const [field, order] = e.target.value.split('-');
                    setSortBy(field as any);
                    setSortOrder(order as 'asc' | 'desc');
                  }}
                  style={{
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <option value="title-asc">Title A-Z</option>
                  <option value="title-desc">Title Z-A</option>
                  <option value="priority-desc">Priority High-Low</option>
                  <option value="priority-asc">Priority Low-High</option>
                  <option value="dueDate-asc">Due Date Early-Late</option>
                  <option value="dueDate-desc">Due Date Late-Early</option>
                  <option value="progress-desc">Progress High-Low</option>
                  <option value="progress-asc">Progress Low-High</option>
                </select>
              </>
            )}
          </div>
        </div>
      )}

      {/* Tasks List */}
      <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
        {filteredAndSortedTasks.length === 0 ? (
          <div style={{
            padding: '40px',
            textAlign: 'center',
            color: '#6b7280'
          }}>
            {searchTerm || filterPriority !== 'all' || filterStatus !== 'all' 
              ? 'No tasks match your filters' 
              : 'No tasks available'}
          </div>
        ) : (
          filteredAndSortedTasks.map((task, taskIndex) => (
            <React.Fragment key={task.id}>
              {/* Main Task Row */}
              <div
                style={{
                  padding: '20px 24px',
                  borderBottom: taskIndex < filteredAndSortedTasks.length - 1 || task.isExpanded ? '1px solid #f1f5f9' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'grid',
                  gridTemplateColumns: '20px 18px 1fr 48px 90px 60px 80px 40px',
                  alignItems: 'center',
                  gap: '16px',
                  backgroundColor: '#ffffff',
                  position: 'relative'
                }}
                onClick={() => {
                  toggleTaskExpansion(task.id);
                  onTaskClick?.(task);
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                  e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.04)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#ffffff';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {/* Expand/Collapse Icon */}
                <div style={{
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  fontSize: '14px',
                  color: '#64748b',
                  transform: task.isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                  transition: 'all 0.2s ease',
                  borderRadius: '4px',
                  backgroundColor: 'transparent'
                }}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  e.currentTarget.style.backgroundColor = '#e2e8f0';
                }}
                onMouseLeave={(e) => {
                  e.stopPropagation();
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}>
                  ▶
                </div>

                {/* Task Checkbox */}
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={(e) => {
                    e.stopPropagation();
                    handleTaskToggle(task);
                  }}
                  style={{
                    width: '18px',
                    height: '18px',
                    cursor: 'pointer',
                    accentColor: '#3b82f6',
                    borderRadius: '4px',
                    justifySelf: 'center'
                  }}
                />

                {/* Task Title and Assignee */}
                <div style={{
                  minWidth: 0,
                  overflow: 'hidden'
                }}>
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: '600',
                    color: task.completed ? '#94a3b8' : '#1e293b',
                    margin: 0,
                    textDecoration: task.completed ? 'line-through' : 'none',
                    lineHeight: '1.4',
                    letterSpacing: '-0.01em',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {task.title}
                  </h3>
                  {task.assignee && (
                    <p style={{
                      margin: '4px 0 0 0',
                      fontSize: '14px',
                      color: '#64748b',
                      fontWeight: '500',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {task.assignee}
                    </p>
                  )}
                </div>

                {/* Progress Circle */}
                <div style={{
                  position: 'relative',
                  width: '48px',
                  height: '48px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  justifySelf: 'center'
                }}>
                  <svg width="48" height="48" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="3"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke={task.progress === 100 ? '#10b981' : '#3b82f6'}
                      strokeWidth="3"
                      strokeDasharray={`${2 * Math.PI * 20}`}
                      strokeDashoffset={`${2 * Math.PI * 20 * (1 - task.progress / 100)}`}
                      strokeLinecap="round"
                      transform="rotate(-90 24 24)"
                      style={{ transition: 'stroke-dashoffset 0.3s ease' }}
                    />
                  </svg>
                  <span style={{
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#374151'
                  }}>
                    {task.progress}%
                  </span>
                </div>

                {/* Due Date */}
                <div style={{
                  textAlign: 'right',
                  minWidth: '90px'
                }}>
                  <div style={{
                    fontSize: '12px',
                    color: '#64748b',
                    fontWeight: '500',
                    marginBottom: '2px'
                  }}>
                    Due Date
                  </div>
                  <div style={{
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#1e293b'
                  }}>
                    {format(task.endDate, 'MMM dd')}
                  </div>
                </div>

                {/* Priority Badge */}
                <span style={{
                  backgroundColor: getPriorityColor(task.priority),
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  textAlign: 'center',
                  justifySelf: 'center'
                }}>
                  {task.priority}
                </span>

                {/* Status Badge */}
                <span style={{
                  backgroundColor: getStatusColor(task.status),
                  color: 'white',
                  padding: '6px 12px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  textTransform: 'capitalize',
                  textAlign: 'center',
                  justifySelf: 'center'
                }}>
                  {task.status.replace('-', ' ')}
                </span>

                {/* Milestone Count Badge */}
                <span style={{
                  backgroundColor: '#f1f5f9',
                  color: '#475569',
                  padding: '6px 8px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600',
                  border: '1px solid #e2e8f0',
                  textAlign: 'center',
                  justifySelf: 'center'
                }}>
                  {task.milestones.length}
                </span>
              </div>

              {/* Milestones */}
              {task.isExpanded && task.milestones.map((milestone, milestoneIndex) => (
                <div
                  key={milestone.id}
                  style={{
                    padding: '16px 24px',
                    borderBottom: milestoneIndex < task.milestones.length - 1 ? '1px solid #f1f5f9' : taskIndex < filteredAndSortedTasks.length - 1 ? '1px solid #f1f5f9' : 'none',
                    backgroundColor: '#f8fafc',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    display: 'grid',
                    gridTemplateColumns: '20px 18px 1fr 48px 90px 60px 80px 40px',
                    alignItems: 'center',
                    gap: '16px',
                    borderLeft: '4px solid transparent',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f1f5f9';
                    e.currentTarget.style.borderLeftColor = milestone.completed ? '#10b981' : '#3b82f6';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                    e.currentTarget.style.borderLeftColor = 'transparent';
                  }}
                >
                  {/* Connection Line */}
                  <div style={{
                    position: 'absolute',
                    left: '44px',
                    top: '0',
                    width: '2px',
                    height: '100%',
                    backgroundColor: '#e2e8f0'
                  }} />
                  
                  {/* Milestone Dot */}
                  <div style={{
                    position: 'absolute',
                    left: '38px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    backgroundColor: milestone.completed ? '#10b981' : '#e2e8f0',
                    border: '3px solid #ffffff',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                  }} />

                  {/* Empty space for expand icon alignment */}
                  <div></div>

                  {/* Milestone Checkbox */}
                  <input
                    type="checkbox"
                    checked={milestone.completed}
                    onChange={(e) => {
                      e.stopPropagation();
                      toggleMilestone(task.id, milestone.id);
                    }}
                    style={{
                      width: '16px',
                      height: '16px',
                      cursor: 'pointer',
                      accentColor: '#10b981',
                      borderRadius: '3px',
                      justifySelf: 'center'
                    }}
                  />

                  {/* Milestone Title and Description */}
                  <div style={{
                    minWidth: 0,
                    overflow: 'hidden'
                  }}>
                    <h4 style={{
                      fontSize: '15px',
                      fontWeight: '500',
                      color: milestone.completed ? '#94a3b8' : '#334155',
                      margin: 0,
                      textDecoration: milestone.completed ? 'line-through' : 'none',
                      lineHeight: '1.4',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {milestone.title}
                    </h4>
                    <p style={{
                      margin: '2px 0 0 0',
                      fontSize: '13px',
                      color: '#64748b',
                      lineHeight: '1.4',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {milestone.description}
                    </p>
                  </div>

                  {/* Empty space for progress column alignment */}
                  <div></div>

                  {/* Due Date */}
                  <div style={{
                    textAlign: 'right',
                    minWidth: '90px'
                  }}>
                    <div style={{
                      fontSize: '11px',
                      color: '#64748b',
                      fontWeight: '500',
                      marginBottom: '1px'
                    }}>
                      Due
                    </div>
                    <div style={{
                      fontSize: '13px',
                      fontWeight: '600',
                      color: '#334155'
                    }}>
                      {milestone.dueDate ? format(milestone.dueDate, 'MMM dd') : 'TBD'}
                    </div>
                  </div>

                  {/* Empty space for priority column alignment */}
                  <div></div>

                  {/* Status Badge */}
                  <span style={{
                    backgroundColor: milestone.completed ? '#dcfce7' : '#fef3c7',
                    color: milestone.completed ? '#166534' : '#92400e',
                    padding: '4px 10px',
                    borderRadius: '16px',
                    fontSize: '11px',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    border: milestone.completed ? '1px solid #bbf7d0' : '1px solid #fde68a',
                    textAlign: 'center',
                    justifySelf: 'center'
                  }}>
                    {milestone.completed ? 'Done' : 'Pending'}
                  </span>

                  {/* Empty space for milestone count column alignment */}
                  <div></div>
                </div>
              ))}
            </React.Fragment>
          ))
        )}
      </div>

      {/* Footer with Count */}
      {filteredAndSortedTasks.length > 0 && (
        <div style={{
          padding: '12px 20px',
          borderTop: '1px solid #e5e7eb',
          backgroundColor: '#f9fafb',
          fontSize: '14px',
          color: '#6b7280',
          textAlign: 'center'
        }}>
          Showing {filteredAndSortedTasks.length} of {tasks.length} tasks
        </div>
      )}
    </div>
  );
};

export default TasksList;