import React, { useState, useEffect } from 'react';
import TaskDetailModal from './TaskDetailModal';
import TopicEditor from './TopicEditor';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
  useDroppable,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  dueDate?: string;
  assignee?: string;
  category: string;
  topics?: string[];
}

export interface Column {
  id: string;
  title: string;
  color: string;
  backgroundColor: string;
  tasks: Task[];
}

interface KanbanViewProps {
  // Props will be added as needed
}

const KanbanView: React.FC<KanbanViewProps> = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showTopicsFor, setShowTopicsFor] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const handleTaskUpdate = (updatedTask: Task) => {
    setColumns(prev => 
      prev.map(column => ({
        ...column,
        tasks: column.tasks.map(task => 
          task.id === updatedTask.id ? updatedTask : task
        )
      }))
    );
  };

  const handleTopicClick = (topic: string) => {
    console.log('Topic clicked:', topic);
    console.log('Setting selectedTopic to:', topic);
    setSelectedTopic(topic);
    setShowTopicsFor(null); // Close the dropdown
    console.log('selectedTopic state should be updated');
  };

  // Close topics dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (showTopicsFor) {
        setShowTopicsFor(null);
      }
    };

    if (showTopicsFor) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showTopicsFor]);
  
  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'todo',
      title: 'ToDo',
      color: '#64748b',
      backgroundColor: '#f1f5f9',
      tasks: [
        {
          id: 'milestone-1',
          title: 'Market Research & Competitor Analysis',
          description: 'Conduct comprehensive research on target market and analyze competitor positioning strategies to establish baseline understanding',
          priority: 'High',
          dueDate: '2025-11-08',
          category: 'Brand Positioning and Messaging',
          topics: ['Market Research', 'Competitive Analysis', 'Brand Strategy', 'Consumer Insights']
        },
        {
          id: 'milestone-2',
          title: 'AI Tool Evaluation & Selection',
          description: 'Research and select appropriate AI automation tools for marketing processes including evaluation criteria and vendor comparison',
          priority: 'Medium',
          dueDate: '2025-11-15',
          category: 'Marketing Automation with AI Tools',
          topics: ['AI Tools', 'Marketing Automation', 'Vendor Selection', 'Tool Integration']
        },
        {
          id: 'milestone-3',
          title: 'Customer Data Collection Strategy',
          description: 'Establish data collection methods for customer segmentation analysis including GDPR compliance and data governance',
          priority: 'Medium',
          dueDate: '2025-11-25',
          category: 'AI-Powered Customer Segmentation and Insights',
          topics: ['Data Collection', 'Customer Analytics', 'GDPR Compliance', 'Data Strategy']
        }
      ]
    },
    {
      id: 'nearing-deadline',
      title: 'Tasks Nearing Deadline',
      color: '#dc2626',
      backgroundColor: '#fef2f2',
      tasks: [
        {
          id: 'milestone-4',
          title: 'Brand Value Proposition Development',
          description: 'Define unique value proposition and key brand differentiators with stakeholder alignment and market validation',
          priority: 'High',
          dueDate: '2025-11-07',
          category: 'Brand Positioning and Messaging',
          topics: ['Value Proposition', 'Brand Differentiation', 'Market Positioning', 'Stakeholder Alignment']
        },
        {
          id: 'milestone-5',
          title: 'Core Messaging Framework Creation',
          description: 'Develop consistent messaging framework for all brand communications across channels and touchpoints',
          priority: 'High',
          dueDate: '2025-11-12',
          category: 'Brand Positioning and Messaging',
          topics: ['Messaging Framework', 'Brand Communication', 'Content Strategy', 'Voice & Tone']
        }
      ]
    },
    {
      id: 'today',
      title: 'Today',
      color: '#f59e0b',
      backgroundColor: '#fefbeb',
      tasks: [
        {
          id: 'milestone-6',
          title: 'Email Automation Workflow Setup',
          description: 'Implement AI-powered email marketing automation workflows with personalization and behavioral triggers',
          priority: 'Medium',
          dueDate: '2025-11-07',
          category: 'Marketing Automation with AI Tools',
          topics: ['Email Marketing', 'Automation Workflows', 'Personalization', 'Customer Journey']
        }
      ]
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      color: '#3b82f6',
      backgroundColor: '#eff6ff',
      tasks: [
        {
          id: 'milestone-7',
          title: 'Social Media AI Integration',
          description: 'Set up AI tools for social media content creation and scheduling with brand consistency and engagement optimization',
          priority: 'Medium',
          dueDate: '2025-11-20',
          category: 'Marketing Automation with AI Tools',
          topics: ['Social Media', 'AI Content Creation', 'Content Scheduling', 'Brand Consistency']
        },
        {
          id: 'milestone-8',
          title: 'AI Segmentation Model Training',
          description: 'Train AI models for automated customer segmentation based on behavior patterns with validation and testing',
          priority: 'Medium',
          dueDate: '2025-11-27',
          category: 'AI-Powered Customer Segmentation and Insights',
          topics: ['Machine Learning', 'Customer Segmentation', 'Behavioral Analytics', 'Model Training']
        }
      ]
    },
    {
      id: 'holding',
      title: 'On Hold',
      color: '#7c3aed',
      backgroundColor: '#f5f3ff',
      tasks: [
        {
          id: 'milestone-9',
          title: 'Brand Guidelines Documentation',
          description: 'Create comprehensive brand guidelines and style guide pending final brand approval and legal review',
          priority: 'Medium',
          dueDate: '2025-11-14',
          category: 'Brand Positioning and Messaging',
          topics: ['Brand Guidelines', 'Style Guide', 'Design Standards', 'Brand Compliance']
        },
        {
          id: 'milestone-10',
          title: 'Chatbot Implementation',
          description: 'Deploy AI chatbot for customer service and lead generation awaiting technical infrastructure setup',
          priority: 'Low',
          dueDate: '2025-11-22',
          category: 'Marketing Automation with AI Tools',
          topics: ['Chatbot Development', 'Customer Service', 'Lead Generation', 'AI Implementation']
        }
      ]
    },
    {
      id: 'done',
      title: 'Done',
      color: '#10b981',
      backgroundColor: '#ecfdf5',
      tasks: [
        {
          id: 'milestone-11',
          title: 'Insights Dashboard Development',
          description: 'Create interactive dashboard for visualizing customer insights and segments with real-time data integration',
          priority: 'Low',
          dueDate: '2025-11-29',
          category: 'AI-Powered Customer Segmentation and Insights',
          topics: ['Data Visualization', 'Dashboard Development', 'Real-time Analytics', 'User Interface']
        },
        {
          id: 'milestone-12',
          title: 'Performance Analytics Setup',
          description: 'Implement tracking and analytics for customer segmentation performance metrics with KPI monitoring',
          priority: 'Low',
          dueDate: '2025-12-02',
          category: 'AI-Powered Customer Segmentation and Insights',
          topics: ['Performance Analytics', 'KPI Tracking', 'Metrics Dashboard', 'ROI Measurement']
        }
      ]
    }
  ]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) {
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTask = findTask(activeId);
    const sourceColumn = findColumnByTaskId(activeId);

    if (!activeTask || !sourceColumn) {
      return;
    }

    // Find the target column. It could be a column ID or a task ID inside a column.
    let targetColumn = columns.find(c => c.id === overId);
    if (!targetColumn) {
      targetColumn = findColumnByTaskId(overId);
    }

    if (!targetColumn) {
      return;
    }

    // Handle dropping in the same column (reordering)
    if (sourceColumn.id === targetColumn.id) {
      if (activeId === overId) {
        return; // Dropped on itself
      }

      setColumns(prev => {
        const newColumns = [...prev];
        const columnIndex = newColumns.findIndex(c => c.id === sourceColumn.id);
        const column = newColumns[columnIndex];
        
        const activeIndex = column.tasks.findIndex(t => t.id === activeId);
        const overIndex = column.tasks.findIndex(t => t.id === overId);

        if (activeIndex !== -1 && overIndex !== -1) {
          const [movedTask] = column.tasks.splice(activeIndex, 1);
          column.tasks.splice(overIndex, 0, movedTask);
        }
        
        return newColumns;
      });
      return;
    }

    // Handle moving to a different column
    setColumns(prev => {
      const sourceColIndex = prev.findIndex(c => c.id === sourceColumn.id);
      const targetColIndex = prev.findIndex(c => c.id === targetColumn!.id);

      const newColumns = [...prev];
      const [removedTask] = newColumns[sourceColIndex].tasks.splice(
        newColumns[sourceColIndex].tasks.findIndex(t => t.id === activeId),
        1
      );

      // Find the position to insert in the target column
      const overTaskIndex = newColumns[targetColIndex].tasks.findIndex(t => t.id === overId);
      if (overTaskIndex !== -1) {
        newColumns[targetColIndex].tasks.splice(overTaskIndex, 0, removedTask);
      } else {
        // If dropping on the column itself, add to the end
        newColumns[targetColIndex].tasks.push(removedTask);
      }
      
      return newColumns;
    });
  };

  const findColumnByTaskId = (taskId: string) => {
    return columns.find(column => column.tasks.some(task => task.id === taskId));
  };

  const findTask = (taskId: string) => {
    for (const column of columns) {
      const task = column.tasks.find(t => t.id === taskId);
      if (task) return task;
    }
    return null;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return '#dc2626';
      case 'Medium': return '#f59e0b';
      case 'Low': return '#10b981';
      default: return '#64748b';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isToday = (dateString?: string) => {
    if (!dateString) return false;
    const taskDate = new Date(dateString);
    const today = new Date();
    
    // Reset time to midnight for accurate date comparison
    taskDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    
    return taskDate.getTime() === today.getTime();
  };

  // Droppable Column Component
  const DroppableColumn = ({ children, id }: { children: React.ReactNode; id: string }) => {
    const { isOver, setNodeRef } = useDroppable({
      id: id,
    });

    return (
      <div
        ref={setNodeRef}
        style={{
          minHeight: '500px',
          backgroundColor: isOver ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
          borderRadius: '8px',
          transition: 'background-color 0.2s ease'
        }}
      >
        {children}
      </div>
    );
  };

  // Task Card Component
  const TaskCard = ({ task, isDragging: isOverlayDragging = false }: { task: Task | null; isDragging?: boolean }) => {
    if (!task) return null;

    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({
      id: task.id,
    });

    const style: React.CSSProperties = {
      transform: CSS.Translate.toString(transform),
      transition,
      boxShadow: isOverlayDragging ? '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' : 'none',
      cursor: isOverlayDragging ? 'grabbing' : 'default',
      opacity: isDragging ? 0.5 : 1,
    };

    return (
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        className="bg-white rounded-lg p-4 mb-3 shadow-sm border border-slate-200"
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'start',
        }}>
          {/* Task Title and Description */}
          <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setSelectedTask(task)}>
            <h4 style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#1e293b',
              margin: '0 0 8px 0',
              lineHeight: '1.4'
            }}>
              {task.title}
            </h4>
          </div>

          {/* Drag Handle */}
          <div 
            {...listeners}
            style={{
              cursor: 'grab',
              padding: '4px',
              marginLeft: '8px',
              color: '#94a3b8'
            }}
          >
            <span className="material-icons-outlined" style={{ fontSize: '20px' }}>
              drag_indicator
            </span>
          </div>
        </div>

        {/* Task Meta */}
        <div style={{
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
          fontSize: '11px',
          marginTop: '12px'
        }}>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {/* Category */}
            <span style={{
              padding: '2px 6px',
              backgroundColor: '#f1f5f9',
              color: '#475569',
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: '500'
            }}>
              {task.category}
            </span>

            {/* Priority */}
            <span style={{
              padding: '2px 6px',
              backgroundColor: `${getPriorityColor(task.priority)}20`,
              color: getPriorityColor(task.priority),
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: '500'
            }}>
              {task.priority}
            </span>
          </div>
        </div>

        {/* Assignee */}
        {task.assignee && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginTop: '12px',
            gap: '6px'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#3b82f6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '10px',
              fontWeight: '600'
            }}>
              {task.assignee.split(' ').map(name => name[0]).join('')}
            </div>
            <span style={{
              fontSize: '10px',
              color: '#64748b'
            }}>
              {task.assignee}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '12px',
          paddingTop: '8px',
          borderTop: '1px solid #e2e8f0'
        }}>
          {/* Date Display */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 8px',
            fontSize: '10px',
            color: '#64748b',
            backgroundColor: '#f8fafc',
            borderRadius: '4px',
            border: '1px solid #e2e8f0'
          }}>
            <span className="material-icons-outlined" style={{ fontSize: '14px', color: '#6b7280' }}>
              calendar_today
            </span>
            {task.dueDate ? formatDate(task.dueDate) : 'No date'}
          </div>

          {/* Topics Dropdown */}
          {task.topics && task.topics.length > 0 && (
            <div style={{ position: 'relative' }}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTopicsFor(showTopicsFor === task.id ? null : task.id);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  fontSize: '10px',
                  color: '#3b82f6',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#eff6ff';
                  e.currentTarget.style.color = '#2563eb';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#3b82f6';
                }}
              >
                <span className="material-icons-outlined" style={{ fontSize: '14px' }}>
                  topic
                </span>
                Topics ({task.topics.length})
              </button>

              {/* Topics Dropdown Menu */}
              {showTopicsFor === task.id && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  right: '0',
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  zIndex: 1000,
                  minWidth: '180px',
                  maxWidth: '250px',
                  padding: '8px',
                  marginTop: '4px'
                }}>
                  <div style={{
                    fontSize: '10px',
                    fontWeight: '600',
                    color: '#374151',
                    marginBottom: '6px',
                    padding: '0 4px'
                  }}>
                    Related Topics
                  </div>
                  {task.topics.map((topic, index) => (
                    <button
                      key={index}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTopicClick(topic);
                        setShowTopicsFor(null);
                      }}
                      style={{
                        display: 'block',
                        width: '100%',
                        textAlign: 'left',
                        padding: '6px 8px',
                        margin: '2px 0',
                        backgroundColor: 'transparent',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '10px',
                        color: '#374151',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#f3f4f6';
                        e.currentTarget.style.color = '#1f2937';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'transparent';
                        e.currentTarget.style.color = '#374151';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span className="material-icons-outlined" style={{ fontSize: '12px', color: '#6b7280' }}>
                          arrow_forward_ios
                        </span>
                        {topic}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  // Kanban Column Component
  const KanbanColumn = ({ column }: { column: Column }) => {
    return (
      <div style={{
        flex: '0 0 auto',
        width: '320px',
        minWidth: '320px',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid #e2e8f0',
        scrollSnapAlign: 'start'
      }}>
        {/* Column Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: '16px',
          marginBottom: '16px',
          borderBottom: `3px solid ${column.color}`
        }}>
          <h3 style={{
            fontSize: '16px',
            fontWeight: '600',
            color: '#1e293b',
            margin: 0
          }}>
            {column.title}
          </h3>
          <span style={{
            backgroundColor: column.backgroundColor,
            color: column.color,
            padding: '4px 8px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: '600',
            minWidth: '24px',
            textAlign: 'center'
          }}>
            {column.tasks.length}
          </span>
        </div>

        {/* Tasks List */}
        <DroppableColumn id={column.id}>
          <SortableContext items={column.tasks.map(task => task.id)} strategy={verticalListSortingStrategy}>
            <div style={{ minHeight: '200px', maxHeight: 'calc(100vh - 320px)', overflowY: 'auto', paddingRight: '6px' }}>
              {column.tasks.length > 0 ? (
                column.tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))
              ) : (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '200px',
                  border: '2px dashed #cbd5e1',
                  borderRadius: '8px',
                  backgroundColor: '#f8fafc',
                  color: '#94a3b8',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Drop tasks here
                </div>
              )}
            </div>
          </SortableContext>
        </DroppableColumn>
      </div>
    );
  };

  // Filter columns to show only today's tasks in the "Today" column
  const filteredColumns = columns.map(column => {
    if (column.id === 'today') {
      // For "Today" column, only show tasks with today's date
      return {
        ...column,
        tasks: column.tasks.filter(task => isToday(task.dueDate))
      };
    }
    return column;
  });

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: '100%',
        backgroundColor: '#f8fafc',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 24px 0 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          flexShrink: 0
        }}>
          <h1 style={{
            fontSize: '28px',
            fontWeight: '700',
            color: '#1e293b',
            margin: 0
          }}>
            Kanban Board
          </h1>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button 
              onClick={() => setShowAddTaskModal(true)}
              style={{
                padding: '10px 20px',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#2563eb';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span className="material-icons-outlined" style={{ fontSize: '18px' }}>add</span>
              Add Task
            </button>
          </div>
        </div>

        {/* Kanban Board Content - horizontal scrollable with snap */}
        <div style={{
          overflowX: 'auto',
          overflowY: 'hidden',
          flex: 1,
          minHeight: 0,
          padding: '0 24px 24px 24px'
        }}>
          <div style={{
            display: 'flex',
            gap: '20px',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            minWidth: 'max-content',
            height: '100%'
          }}>
            {filteredColumns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
              />
            ))}
          </div>
        </div>
      </div>

      <DragOverlay>
        {activeId ? (
          <TaskCard 
            task={(() => {
              for (const column of columns) {
                const task = column.tasks.find(t => t.id === activeId);
                if (task) return task;
              }
              return null;
            })()} 
            isDragging={true}
          />
        ) : null}
      </DragOverlay>

      {selectedTask && (
        <TaskDetailModal 
          task={selectedTask} 
          onClose={() => setSelectedTask(null)}
          onTaskUpdate={handleTaskUpdate}
          onTopicClick={handleTopicClick}
        />
      )}

      {/* Right Slide Panel for Topic Editor */}
      {selectedTopic && (
        <div style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '70%',
          height: '100vh',
          backgroundColor: 'white',
          zIndex: 1000,
          boxShadow: '-4px 0 20px rgba(0, 0, 0, 0.15)',
          transform: 'translateX(0)',
          transition: 'transform 0.3s ease-in-out'
        }}>
          <TopicEditor 
            subject={{ id: '1', title: 'Marketing', chapters: 24, complexity: 'Hard' as const }}
            chapter={{ id: '1', title: 'Brand Strategy', topics: 10, level: 'Hard' as const }}
            topic={{ id: '1', title: selectedTopic, level: 'Medium' as const, excludeFromReview: false }}
            onBack={() => setSelectedTopic(null)}
          />
          <TopicEditor 
            subject={{ id: '1', title: 'Marketing', chapters: 24, complexity: 'Hard' as const }}
            chapter={{ id: '1', title: 'Brand Strategy', topics: 10, level: 'Hard' as const }}
            topic={{ id: '1', title: selectedTopic, level: 'Medium' as const, excludeFromReview: false }}
            onBack={() => setSelectedTopic(null)}
          />
        </div>
      )}

      {/* Backdrop overlay */}
      {selectedTopic && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.3)',
            zIndex: 999
          }}
          onClick={() => setSelectedTopic(null)}
        />
      )}
    </DndContext>
  );
};

export default KanbanView;