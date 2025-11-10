import React, { useState, useEffect } from 'react';
import {
  DndContext,
  DragOverlay,
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
  closestCenter,
  DragStartEvent,
  DragEndEvent,
  useDroppable,
} from '@dnd-kit/core';
import { 
  SortableContext, 
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { format, addDays, subDays, startOfWeek, addWeeks, subWeeks } from 'date-fns';

// Helper functions
const getCategoryIcon = (category: string): string => {
  const icons: { [key: string]: string } = {
    'Meeting': '🤝',
    'Work': '💼',
    'Personal': '🏠',
    'Health': '🏃',
    'Education': '📚'
  };
  return icons[category] || '📋';
};

const getComplexityLineStyle = (complexity: 'Low' | 'Medium' | 'High') => {
  if (complexity === 'High') return { borderBottom: '3px solid #ef4444' };
  if (complexity === 'Medium') return { borderBottom: '3px solid #3b82f6' };
  return {};
};

const getPriorityTagStyle = (priority: 'Low' | 'Medium' | 'High') => {
  if (priority === 'High') return { backgroundColor: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' };
  if (priority === 'Medium') return { backgroundColor: '#fef3c7', color: '#d97706', border: '1px solid #fde68a' };
  return { backgroundColor: '#f0fdf4', color: '#16a34a', border: '1px solid #bbf7d0' };
};

const getEventBackgroundColor = (category: string, isDragging: boolean) => {
  if (category === 'Meeting') {
    return isDragging ? '#dc2626' : '#ef4444'; // Red colors for meetings
  }
  return isDragging ? '#4b5563' : '#6b7280'; // Default gray colors
};

interface Task {
  id: string;
  title: string;
  description: string;
  duration: number; // hours
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  complexity: 'Low' | 'Medium' | 'High';
}

interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  complexity: 'Low' | 'Medium' | 'High';
}

const DroppableTimeSlot = ({ 
  hour, 
  activeId, 
  children, 
  hasConflict,
  id
}: { 
  hour: number; 
  activeId: string | null; 
  children: React.ReactNode;
  hasConflict: boolean;
  id?: string;
}) => {
  const { isOver, setNodeRef } = useDroppable({
    id: id || `calendar-${hour}`,
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        height: '60px',
        borderBottom: '1px solid #e5e7eb',
        backgroundColor: isOver 
          ? hasConflict 
            ? '#fef2f2' 
            : '#dbeafe' 
          : '#ffffff',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: '0 12px',
        transition: 'background-color 0.2s ease',
      }}
    >
      {activeId && isOver && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '12px',
          color: hasConflict ? '#dc2626' : '#3b82f6',
          fontWeight: '500',
          pointerEvents: 'none',
          textAlign: 'center'
        }}>
          {hasConflict ? (
            <div>
              <div>⚠️ Conflict!</div>
              <div style={{ fontSize: '10px' }}>Time slot occupied</div>
            </div>
          ) : (
            `Drop here for ${(() => {
              if (hour === 0) return '12 AM';
              if (hour === 12) return '12 PM';
              if (hour < 12) return `${hour.toString().padStart(2, ' ')} AM`;
              return `${(hour - 12).toString().padStart(2, ' ')} PM`;
            })()}`
          )}
        </div>
      )}
      
      {/* Half-hour dashed line */}
      <div style={{
        position: 'absolute',
        top: '30px', // Middle of the 60px hour slot
        left: '0',
        right: '0',
        height: '1px',
        borderTop: '1px dashed #d1d5db',
        pointerEvents: 'none',
        opacity: 0.6
      }} />
      
      {children}
    </div>
  );
};

const SortableTask = ({ task }: { task: Task }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
    >
      <div
        style={{
          padding: '16px',
          backgroundColor: isDragging ? '#dbeafe' : '#ffffff',
          border: isDragging ? '2px solid #3b82f6' : '1px solid #e5e7eb',
          borderRadius: '8px',
          boxShadow: isDragging 
            ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' 
            : '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
          cursor: isDragging ? 'grabbing' : 'grab',
          transition: isDragging ? 'none' : 'all 0.2s ease',
          zIndex: isDragging ? 1000 : 'auto',
          opacity: isDragging ? 0.5 : 1
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 style={{ 
            fontSize: '16px', 
            fontWeight: '500', 
            margin: '0 0 8px 0', 
            color: isDragging ? '#1e40af' : '#111827'
          }}>
            {task.title}
          </h3>
          <button style={{
            background: 'none',
            border: 'none',
            fontSize: '18px',
            color: '#9ca3af',
            cursor: 'pointer'
          }}>⋮</button>
        </div>
        
        <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '8px' }}>
          <div>{task.description}</div>
          <div>Duration: {task.duration}h</div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
          {/* Category Icon */}
          <span style={{
            padding: '4px 8px',
            fontSize: '11px',
            backgroundColor: '#f3f4f6',
            color: '#4b5563',
            borderRadius: '4px',
            fontWeight: '500'
          }}>
            {getCategoryIcon(task.category)} {task.category}
          </span>
          
          {/* Priority Tag */}
          <span style={{
            padding: '4px 8px',
            fontSize: '11px',
            borderRadius: '4px',
            fontWeight: '500',
            ...getPriorityTagStyle(task.priority)
          }}>
            {task.priority} Priority
          </span>
          
          {/* Complexity Indicator */}
          <div style={{
            padding: '2px 0',
            fontSize: '10px',
            color: '#6b7280',
            ...getComplexityLineStyle(task.complexity)
          }}>
            {task.complexity === 'High' && '⭐⭐⭐'}
            {task.complexity === 'Medium' && '⭐⭐'}
            {task.complexity === 'Low' && '⭐'}
          </div>
        </div>
      </div>
    </div>
  );
};

interface ModernCalendarViewProps {
  onSettingsClick?: () => void;
  onPlanWithAI?: (planFunction: () => void) => void;
}

const DraggableEvent = ({ event, eventStyle }: { event: CalendarEvent; eventStyle: { top: string; height: string } }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: event.id });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{
        position: 'absolute',
        left: '16px',
        right: '16px',
        top: eventStyle.top,
        height: eventStyle.height,
        backgroundColor: getEventBackgroundColor(event.category, isDragging),
        borderRadius: '6px',
        padding: '8px 12px',
        color: 'white',
        fontSize: '13px',
        fontWeight: '500',
        pointerEvents: 'auto',
        cursor: isDragging ? 'grabbing' : 'grab',
        boxShadow: isDragging 
          ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          : '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        zIndex: isDragging ? 1000 : 10,
        opacity: isDragging ? 0.8 : 1,
        transform: isDragging ? CSS.Transform.toString(transform) : undefined,
        transition: isDragging ? 'none' : transition,
        ...getComplexityLineStyle(event.complexity)
      }}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '600', marginBottom: '2px' }}>
          <span>{getCategoryIcon(event.category)}</span>
          <span>{event.title}</span>
        </div>
        <div style={{ fontSize: '11px', opacity: 0.9, marginBottom: '4px' }}>
          {format(event.startTime, 'h:mm a')} - {format(event.endTime, 'h:mm a')}
        </div>
        <div style={{ display: 'flex', gap: '4px', fontSize: '10px' }}>
          <span style={{
            padding: '2px 4px',
            borderRadius: '3px',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontSize: '9px'
          }}>
            {event.priority}
          </span>
          <span>
            {event.complexity === 'High' && '⭐⭐⭐'}
            {event.complexity === 'Medium' && '⭐⭐'}
            {event.complexity === 'Low' && '⭐'}
          </span>
        </div>
    </div>
  );
};

const WeeklyDraggableEvent = ({ event, eventStyle }: { event: CalendarEvent; eventStyle: React.CSSProperties }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: event.id });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={{
        ...eventStyle,
        backgroundColor: getEventBackgroundColor(event.category, isDragging),
        color: 'white',
        ...getComplexityLineStyle(event.complexity),
        pointerEvents: 'auto',
        cursor: isDragging ? 'grabbing' : 'grab',
        boxShadow: isDragging 
          ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
          : '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
        overflow: 'hidden',
        zIndex: isDragging ? 1000 : 10,
        opacity: isDragging ? 0.8 : 1,
        transform: isDragging ? CSS.Transform.toString(transform) : undefined,
        transition: isDragging ? 'none' : transition,
      }}
      title={`${event.title} - ${format(event.startTime, 'h:mm a')} to ${format(event.endTime, 'h:mm a')}`}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '600', marginBottom: '2px', fontSize: '11px' }}>
          <span>{getCategoryIcon(event.category)}</span>
          <span>{event.title}</span>
        </div>
        <div style={{ fontSize: '10px', opacity: 0.9, marginBottom: '4px' }}>
          {format(event.startTime, 'h:mm a')} - {format(event.endTime, 'h:mm a')}
        </div>
        <div style={{ display: 'flex', gap: '4px', fontSize: '9px', alignItems: 'center' }}>
          <span style={{
            padding: '2px 4px',
            borderRadius: '3px',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            fontSize: '8px'
          }}>
            {event.priority}
          </span>
          <span>
            {event.complexity === 'High' && '⭐⭐⭐'}
            {event.complexity === 'Medium' && '⭐⭐'}
            {event.complexity === 'Low' && '⭐'}
          </span>
        </div>
    </div>
  );
};

const ModernCalendarView: React.FC<ModernCalendarViewProps> = ({ onSettingsClick, onPlanWithAI }) => {
  console.log('ModernCalendarView component rendering...');
  
  const [renderKey, setRenderKey] = useState(0);
  const [tasks, setTasks] = useState<Task[]>([
    // Brand Positioning and Messaging Milestones
    {
      id: 'task-1',
      title: 'Market Research & Competitor Analysis',
      description: 'Conduct comprehensive research on target market and analyze competitor positioning strategies',
      duration: 3,
      category: 'Brand Positioning and Messaging',
      priority: 'High',
      complexity: 'Medium'
    },
    {
      id: 'task-2',
      title: 'Brand Value Proposition Development',
      description: 'Define unique value proposition and key brand differentiators',
      duration: 3,
      category: 'Brand Positioning and Messaging',
      priority: 'High',
      complexity: 'High'
    },
    {
      id: 'task-3',
      title: 'Core Messaging Framework Creation',
      description: 'Develop consistent messaging framework for all brand communications',
      duration: 3,
      category: 'Brand Positioning and Messaging',
      priority: 'High',
      complexity: 'Medium'
    },
    {
      id: 'task-4',
      title: 'Brand Guidelines Documentation',
      description: 'Create comprehensive brand guidelines and style guide',
      duration: 3,
      category: 'Brand Positioning and Messaging',
      priority: 'Medium',
      complexity: 'Low'
    },
    
    // Marketing Automation with AI Tools Milestones
    {
      id: 'task-5',
      title: 'AI Tool Evaluation & Selection',
      description: 'Research and select appropriate AI automation tools for marketing processes',
      duration: 2,
      category: 'Marketing Automation with AI Tools',
      priority: 'Medium',
      complexity: 'High'
    },
    {
      id: 'task-6',
      title: 'Email Automation Workflow Setup',
      description: 'Implement AI-powered email marketing automation workflows',
      duration: 3,
      category: 'Marketing Automation with AI Tools',
      priority: 'Medium',
      complexity: 'High'
    },
    {
      id: 'task-7',
      title: 'Social Media AI Integration',
      description: 'Set up AI tools for social media content creation and scheduling',
      duration: 2.5,
      category: 'Marketing Automation with AI Tools',
      priority: 'Medium',
      complexity: 'Medium'
    },
    {
      id: 'task-8',
      title: 'Chatbot Implementation',
      description: 'Deploy AI chatbot for customer service and lead generation',
      duration: 3,
      category: 'Marketing Automation with AI Tools',
      priority: 'Low',
      complexity: 'High'
    },
    
    // AI-Powered Customer Segmentation and Insights Milestones
    {
      id: 'task-9',
      title: 'Customer Data Collection Strategy',
      description: 'Establish data collection methods for customer segmentation analysis',
      duration: 2,
      category: 'AI-Powered Customer Segmentation and Insights',
      priority: 'Medium',
      complexity: 'Low'
    },
    {
      id: 'task-10',
      title: 'AI Segmentation Model Training',
      description: 'Train AI models for automated customer segmentation based on behavior patterns',
      duration: 7,
      category: 'AI-Powered Customer Segmentation and Insights',
      priority: 'Medium',
      complexity: 'High'
    },
    {
      id: 'task-11',
      title: 'Insights Dashboard Development',
      description: 'Create interactive dashboard for visualizing customer insights and segments',
      duration: 3,
      category: 'AI-Powered Customer Segmentation and Insights',
      priority: 'Low',
      complexity: 'Medium'
    },
    {
      id: 'task-12',
      title: 'Performance Analytics Setup',
      description: 'Implement tracking and analytics for customer segmentation performance metrics',
      duration: 3,
      category: 'AI-Powered Customer Segmentation and Insights',
      priority: 'Low',
      complexity: 'Low'
    }
  ]);

  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([
    // Meeting Milestones - Red Background
    {
      id: 'meeting-1',
      title: 'Brand Strategy Alignment Meeting',
      description: 'Cross-functional meeting to align on brand positioning strategy and messaging framework',
      startTime: new Date(2025, 10, 7, 9, 0), // Nov 7, 2025 at 9 AM (Today)
      endTime: new Date(2025, 10, 7, 11, 0),
      category: 'Meeting',
      priority: 'High',
      complexity: 'Medium'
    },
    {
      id: 'meeting-2',
      title: 'AI Marketing Tools Review Meeting',
      description: 'Quarterly review meeting to evaluate AI marketing automation tools and performance',
      startTime: new Date(2025, 10, 8, 14, 0), // Nov 8, 2025 at 2 PM
      endTime: new Date(2025, 10, 8, 16, 0),
      category: 'Meeting',
      priority: 'High',
      complexity: 'High'
    },
    {
      id: 'meeting-3',
      title: 'Customer Segmentation Workshop',
      description: 'Collaborative workshop to discuss AI-powered customer segmentation strategies',
      startTime: new Date(2025, 10, 11, 10, 0), // Nov 11, 2025 at 10 AM
      endTime: new Date(2025, 10, 11, 12, 30),
      category: 'Meeting',
      priority: 'High',
      complexity: 'High'
    },
    {
      id: 'meeting-4',
      title: 'Marketing Campaign Kickoff Meeting',
      description: 'Project kickoff meeting for new marketing campaign development and planning',
      startTime: new Date(2025, 10, 13, 15, 0), // Nov 13, 2025 at 3 PM
      endTime: new Date(2025, 10, 13, 17, 0),
      category: 'Meeting',
      priority: 'High',
      complexity: 'Medium'
    },
    {
      id: 'meeting-5',
      title: 'Data Analytics Strategy Meeting',
      description: 'Strategic planning meeting for implementing advanced data analytics and insights',
      startTime: new Date(2025, 10, 15, 11, 0), // Nov 15, 2025 at 11 AM
      endTime: new Date(2025, 10, 15, 13, 0),
      category: 'Meeting',
      priority: 'Medium',
      complexity: 'High'
    },
    {
      id: 'meeting-6',
      title: 'Automation Workflow Design Meeting',
      description: 'Technical meeting to design and plan marketing automation workflow implementation',
      startTime: new Date(2025, 10, 18, 13, 0), // Nov 18, 2025 at 1 PM
      endTime: new Date(2025, 10, 18, 15, 0),
      category: 'Meeting',
      priority: 'Medium',
      complexity: 'High'
    },
    {
      id: 'meeting-7',
      title: 'Brand Guidelines Approval Meeting',
      description: 'Final review and approval meeting for brand guidelines and documentation',
      startTime: new Date(2025, 10, 20, 16, 0), // Nov 20, 2025 at 4 PM
      endTime: new Date(2025, 10, 20, 17, 30),
      category: 'Meeting',
      priority: 'Medium',
      complexity: 'Low'
    },
    {
      id: 'meeting-8',
      title: 'Performance Metrics Review Meeting',
      description: 'Monthly meeting to review marketing performance metrics and KPI analysis',
      startTime: new Date(2025, 10, 22, 10, 0), // Nov 22, 2025 at 10 AM
      endTime: new Date(2025, 10, 22, 11, 30),
      category: 'Meeting',
      priority: 'Medium',
      complexity: 'Medium'
    },
    {
      id: 'meeting-9',
      title: 'Technology Integration Planning Meeting',
      description: 'Planning meeting for integrating AI tools with existing marketing technology stack',
      startTime: new Date(2025, 10, 25, 14, 0), // Nov 25, 2025 at 2 PM
      endTime: new Date(2025, 10, 25, 16, 0),
      category: 'Meeting',
      priority: 'High',
      complexity: 'High'
    },
    {
      id: 'meeting-10',
      title: 'End-of-Month Strategy Review',
      description: 'Strategic review meeting to assess progress and plan for December initiatives',
      startTime: new Date(2025, 10, 28, 10, 0), // Nov 28, 2025 at 10 AM
      endTime: new Date(2025, 10, 28, 12, 0),
      category: 'Meeting',
      priority: 'Medium',
      complexity: 'Medium'
    }
  ]);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date()); // Start with today's date
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [showMiniCalendar, setShowMiniCalendar] = useState(false);
  const [viewType, setViewType] = useState<'daily' | 'weekly'>('daily');
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    duration: 1,
    category: 'Work',
    priority: 'Medium' as 'Low' | 'Medium' | 'High',
    complexity: 'Medium' as 'Low' | 'Medium' | 'High'
  });

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const hours = Array.from({ length: 24 }, (_, i) => i); // 12 AM to 11 PM (0-23)

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && (over.id.toString().startsWith('calendar-') || over.id.toString().startsWith('weekly-'))) {
      const draggedId = active.id as string;
      let targetDate: Date;
      let hourIndex: number;
      
      if (over.id.toString().startsWith('weekly-')) {
        // Weekly view drop: weekly-dayIndex-hour
        const parts = over.id.toString().split('-');
        const dayIndex = parseInt(parts[1]);
        hourIndex = parseInt(parts[2]);
        const weekDays = getWeekDays();
        targetDate = weekDays[dayIndex];
      } else {
        // Daily view drop: calendar-hour
        hourIndex = parseInt(over.id.toString().split('-')[1]);
        targetDate = new Date(selectedDate);
      }
      
      // Check if it's a task from the sidebar
      const task = tasks.find(t => t.id === draggedId);
      if (task) {
        const startTime = new Date(targetDate);
        startTime.setHours(hourIndex, 0, 0, 0);
        
        // Use numeric duration directly
        const hours = Math.floor(task.duration);
        const minutes = (task.duration - hours) * 60;
        
        const endTime = new Date(startTime);
        endTime.setHours(startTime.getHours() + hours, startTime.getMinutes() + minutes);

        // Check for time conflicts (excluding current event if it exists)
        if (hasTimeConflict(startTime, endTime, targetDate)) {
          alert(`⚠️ Time conflict! There's already an event scheduled during ${startTime.getHours()}:${startTime.getMinutes().toString().padStart(2, '0')} - ${endTime.getHours()}:${endTime.getMinutes().toString().padStart(2, '0')}`);
          setActiveId(null);
          return;
        }

        const newEvent: CalendarEvent = {
          id: `event-${Date.now()}`,
          title: task.title,
          description: task.description,
          startTime,
          endTime,
          category: task.category,
          priority: task.priority,
          complexity: task.complexity
        };

        setCalendarEvents([...calendarEvents, newEvent]);
        setTasks(tasks.filter(t => t.id !== draggedId));
      }
      
      // Check if it's an existing event being moved
      const existingEvent = calendarEvents.find(e => e.id === draggedId);
      if (existingEvent) {
        const startTime = new Date(targetDate);
        startTime.setHours(hourIndex, 0, 0, 0);
        
        // Calculate duration from existing event
        const duration = (existingEvent.endTime.getTime() - existingEvent.startTime.getTime()) / (1000 * 60 * 60);
        const hours = Math.floor(duration);
        const minutes = (duration - hours) * 60;
        
        const endTime = new Date(startTime);
        endTime.setHours(startTime.getHours() + hours, startTime.getMinutes() + minutes);

        // Check for time conflicts (excluding the current event)
        const otherEvents = calendarEvents.filter(e => e.id !== draggedId);
        const hasConflict = otherEvents.some(event => {
          if (!isEventOnSelectedDate(event)) return false;
          return (
            (startTime >= event.startTime && startTime < event.endTime) ||
            (endTime > event.startTime && endTime <= event.endTime) ||
            (startTime <= event.startTime && endTime >= event.endTime)
          );
        });

        if (hasConflict) {
          alert(`⚠️ Time conflict! There's already an event scheduled during ${startTime.getHours()}:${startTime.getMinutes().toString().padStart(2, '0')} - ${endTime.getHours()}:${endTime.getMinutes().toString().padStart(2, '0')}`);
          setActiveId(null);
          return;
        }

        // Update the event's time
        const updatedEvent = {
          ...existingEvent,
          startTime,
          endTime
        };

        setCalendarEvents(calendarEvents.map(e => e.id === draggedId ? updatedEvent : e));
      }
    }
    
    setActiveId(null);
  };

  const handleAddEvent = () => {
    if (!newEvent.title.trim()) return;
    
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: newEvent.title,
      description: newEvent.description,
      duration: newEvent.duration,
      category: newEvent.category,
      priority: newEvent.priority,
      complexity: newEvent.complexity
    };
    
    setTasks([...tasks, newTask]);
    setNewEvent({
      title: '',
      description: '',
      duration: 1,
      category: 'Work',
      priority: 'Medium',
      complexity: 'Medium'
    });
    setShowAddEventModal(false);
  };

  const isEventOnSelectedDate = (event: CalendarEvent) => {
    const eventDate = event.startTime;
    return (
      eventDate.getFullYear() === selectedDate.getFullYear() &&
      eventDate.getMonth() === selectedDate.getMonth() &&
      eventDate.getDate() === selectedDate.getDate()
    );
  };

  const hasTimeConflict = (newStartTime: Date, newEndTime: Date, targetDate?: Date) => {
    return calendarEvents.some(event => {
      // Check if events are on the same date
      const checkDate = targetDate || selectedDate;
      const eventDate = event.startTime;
      const isSameDate = (
        eventDate.getFullYear() === checkDate.getFullYear() &&
        eventDate.getMonth() === checkDate.getMonth() &&
        eventDate.getDate() === checkDate.getDate()
      );
      
      if (!isSameDate) return false;
      
      // Check for time overlap
      return (
        (newStartTime >= event.startTime && newStartTime < event.endTime) ||
        (newEndTime > event.startTime && newEndTime <= event.endTime) ||
        (newStartTime <= event.startTime && newEndTime >= event.endTime)
      );
    });
  };

  const hasConflictAtHour = (hour: number) => {
    if (!activeId) return false;
    
    const task = tasks.find(t => t.id === activeId);
    if (!task) return false;
    
    const startTime = new Date(selectedDate);
    startTime.setHours(hour, 0, 0, 0);
    
    const hours = Math.floor(task.duration);
    const minutes = (task.duration - hours) * 60;
    
    const endTime = new Date(startTime);
    endTime.setHours(startTime.getHours() + hours, startTime.getMinutes() + minutes);
    
    return hasTimeConflict(startTime, endTime, selectedDate);
  };

  const getEventsForSelectedDate = () => {
    return calendarEvents.filter(isEventOnSelectedDate);
  };

  // Weekly view functions
  const getWeekDays = () => {
    const start = startOfWeek(selectedDate);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const getEventsForDate = (date: Date) => {
    return calendarEvents.filter(event => {
      const eventDate = event.startTime;
      return (
        eventDate.getFullYear() === date.getFullYear() &&
        eventDate.getMonth() === date.getMonth() &&
        eventDate.getDate() === date.getDate()
      );
    });
  };

  const getWeeklyEventStyle = (event: CalendarEvent, dayWidth: number) => {
    const startHour = event.startTime.getHours();
    const startMinute = event.startTime.getMinutes();
    const endHour = event.endTime.getHours();
    const endMinute = event.endTime.getMinutes();

    const startPosition = (startHour * 60 + startMinute);
    const duration = ((endHour - startHour) * 60 + (endMinute - startMinute));
    
    const hourHeight = 60; // pixels per hour
    const top = (startPosition / 60) * hourHeight;
    const height = (duration / 60) * hourHeight;

    return {
      position: 'absolute' as const,
      top: `${top}px`,
      height: `${Math.max(height, 40)}px`,
      left: '4px',
      right: '4px',
      borderRadius: '6px',
      padding: '6px 8px',
      fontSize: '12px',
      overflow: 'hidden',
      zIndex: 10,
      cursor: 'pointer',
      pointerEvents: 'auto' as const,
      boxShadow: '0 2px 4px 0 rgba(0, 0, 0, 0.1)'
    };
  };

  const getEventStyle = (event: CalendarEvent) => {
    const startHour = event.startTime.getHours();
    const startMinute = event.startTime.getMinutes();
    const endHour = event.endTime.getHours();
    const endMinute = event.endTime.getMinutes();

    const startPosition = (startHour * 60 + startMinute);
    const duration = ((endHour - startHour) * 60 + (endMinute - startMinute));
    
    const hourHeight = 60; // pixels per hour
    const top = (startPosition / 60) * hourHeight;
    const height = (duration / 60) * hourHeight;

    return {
      top: `${top}px`,
      height: `${height}px`,
    };
  };

  // Current time line helper
  const getCurrentTimePosition = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;
    const hourHeight = 60; // pixels per hour
    return (totalMinutes / 60) * hourHeight;
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getFullYear() === today.getFullYear() &&
      date.getMonth() === today.getMonth() &&
      date.getDate() === today.getDate()
    );
  };

  const handlePlanWithAI = () => {
    if (tasks.length === 0) {
      console.log('No tasks to schedule!');
      return;
    }

    console.log('Starting AI Planning with', tasks.length, 'tasks');

    // Start from today
    const today = new Date();
    const currentHour = today.getHours();
    const scheduledEvents: CalendarEvent[] = [];
    const workingHours = [9, 10, 11, 13, 14, 15, 16, 17]; // 9AM-12PM, 1PM-6PM (avoiding lunch hour)
    const maxEventsPerDay = 4;
    let currentDate = new Date(today);

    // Sort tasks by priority (High -> Medium -> Low) and complexity (High -> Medium -> Low)
    const sortedTasks = [...tasks].sort((a, b) => {
      const priorityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
      const complexityOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
      
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[b.priority] - priorityOrder[a.priority]; // Higher priority first
      }
      return complexityOrder[b.complexity] - complexityOrder[a.complexity]; // Higher complexity first
    });

    console.log('Sorted tasks:', sortedTasks.map(t => `${t.title} (${t.priority}/${t.complexity})`));

    for (let taskIndex = 0; taskIndex < sortedTasks.length; taskIndex++) {
      const task = sortedTasks[taskIndex];
      let scheduled = false;
      let dayAttempts = 0;
      
      console.log(`Scheduling task ${taskIndex + 1}: ${task.title} (${task.duration}h)`);

      while (!scheduled && dayAttempts < 30) { // Try for 30 days max
        const currentDateString = currentDate.toDateString();
        
        // Count existing events for current date (both existing and newly scheduled)
        const eventsOnCurrentDate = [...calendarEvents, ...scheduledEvents].filter(event => 
          event.startTime.toDateString() === currentDateString
        );
        
        console.log(`Day ${dayAttempts + 1} (${currentDateString}): ${eventsOnCurrentDate.length} existing events`);

        // If we already have max events for this day, move to next day
        if (eventsOnCurrentDate.length >= maxEventsPerDay) {
          console.log(`Day full (${eventsOnCurrentDate.length}/${maxEventsPerDay}), moving to next day`);
          currentDate = new Date(currentDate);
          currentDate.setDate(currentDate.getDate() + 1);
          dayAttempts++;
          continue;
        }

        // Try to find available time slot for current day
        let slotFound = false;
        for (const hour of workingHours) {
          const startTime = new Date(currentDate);
          startTime.setHours(hour, 0, 0, 0);
          
          // If scheduling for today, skip time slots that are in the past or current hour
          const isToday = currentDate.toDateString() === today.toDateString();
          if (isToday && hour <= currentHour) {
            console.log(`Slot ${hour}:00 is in the past or current hour, skipping`);
            continue;
          }
          
          const taskHours = Math.floor(task.duration);
          const taskMinutes = (task.duration - taskHours) * 60;
          
          const endTime = new Date(startTime);
          endTime.setHours(startTime.getHours() + taskHours, startTime.getMinutes() + taskMinutes);

          // Don't schedule past 6 PM
          if (endTime.getHours() > 18 || (endTime.getHours() === 18 && endTime.getMinutes() > 0)) {
            console.log(`Slot ${hour}:00 would end too late (${endTime.getHours()}:${endTime.getMinutes()})`);
            continue;
          }

          // Check for conflicts with existing events and already scheduled events
          const conflictingEvent = [...calendarEvents, ...scheduledEvents].find(event => {
            if (event.startTime.toDateString() !== currentDateString) return false;
            return (
              (startTime >= event.startTime && startTime < event.endTime) ||
              (endTime > event.startTime && endTime <= event.endTime) ||
              (startTime <= event.startTime && endTime >= event.endTime)
            );
          });

          if (!conflictingEvent) {
            const newEvent: CalendarEvent = {
              id: `ai-event-${Date.now()}-${Math.random()}`,
              title: task.title,
              description: task.description,
              startTime,
              endTime,
              category: task.category,
              priority: task.priority,
              complexity: task.complexity
            };

            scheduledEvents.push(newEvent);
            scheduled = true;
            slotFound = true;
            console.log(`✓ Scheduled "${task.title}" at ${hour}:00 on ${currentDateString}`);
            break;
          } else {
            console.log(`Slot ${hour}:00 conflicts with "${conflictingEvent.title}"`);
          }
        }

        if (!slotFound) {
          console.log(`No available slots on ${currentDateString}, moving to next day`);
          currentDate = new Date(currentDate);
          currentDate.setDate(currentDate.getDate() + 1);
          dayAttempts++;
        }
      }

      if (!scheduled) {
        console.warn(`❌ Could not schedule task: ${task.title} after ${dayAttempts} days`);
      }

      // Reset current date for next task (start fresh from today)
      currentDate = new Date(today);
    }

    console.log('AI Planning completed. Scheduled events:', scheduledEvents);

    if (scheduledEvents.length > 0) {
      // Add scheduled events to calendar and remove tasks from sidebar
      const updatedEvents = [...calendarEvents, ...scheduledEvents];
      const scheduledTaskTitles = scheduledEvents.map(e => e.title);
      const remainingTasks = tasks.filter(t => !scheduledTaskTitles.includes(t.title));
      
      // Update both states
      setCalendarEvents(updatedEvents);
      setTasks(remainingTasks);
      
      // Navigate to today's date to show scheduled events
      setSelectedDate(new Date());
      
      // Force re-render to show changes immediately
      setRenderKey(prev => prev + 1);
      
      console.log(`🤖 AI Planning Complete! Scheduled ${scheduledEvents.length} out of ${sortedTasks.length} tasks`);
    }
  };

  // Pass the handlePlanWithAI function to parent component when component mounts
  useEffect(() => {
    if (onPlanWithAI) {
      onPlanWithAI(handlePlanWithAI);
    }
  }, [onPlanWithAI]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div 
        key={renderKey}
        style={{
          display: 'flex',
          height: '100vh',
          backgroundColor: '#f9fafb',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
        }}>
        {/* Main Content */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Tasks List - Hidden in weekly view */}
          {viewType === 'daily' && (
            <div style={{
              width: '350px',
              backgroundColor: '#ffffff',
              borderRight: '1px solid #e5e7eb',
            padding: '16px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px', color: '#111827' }}>
              Needs Rescheduling
            </h2>

            <SortableContext items={[...tasks.map(t => t.id), ...calendarEvents.map(e => e.id)]}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {tasks.map((task) => (
                  <SortableTask key={task.id} task={task} />
                ))}
              </div>
            </SortableContext>

            {/* Action Buttons */}
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button 
                onClick={() => setShowAddEventModal(true)}
                style={{
                  padding: '12px',
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <span>➕</span>
                Add Event
              </button>
              
              <button 
                onClick={handlePlanWithAI}
                style={{
                  padding: '12px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                <span>🤖</span>
                Plan with AI
              </button>
              
              {onSettingsClick && (
                <button 
                  onClick={onSettingsClick}
                  style={{
                    padding: '12px',
                    backgroundColor: '#6b7280',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px'
                  }}
                >
                  <span>⚙️</span>
                  Settings
                </button>
              )}
            </div>
          </div>
          )}

          {/* Calendar */}
          <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            {/* Calendar Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div>
                  <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '4px', color: '#111827' }}>
                    My Schedule
                  </h2>
                  <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
                    {viewType === 'daily' 
                      ? format(selectedDate, 'EEEE, MMMM dd, yyyy')
                      : `Week of ${format(startOfWeek(selectedDate), 'MMMM dd, yyyy')}`
                    }
                  </p>
                </div>
                
                {/* View Toggle Buttons */}
                <div style={{ display: 'flex', gap: '4px', backgroundColor: '#f3f4f6', borderRadius: '8px', padding: '4px' }}>
                  <button
                    onClick={() => setViewType('daily')}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: viewType === 'daily' ? '#3b82f6' : 'transparent',
                      color: viewType === 'daily' ? 'white' : '#374151',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '500',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    Daily
                  </button>
                  <button
                    onClick={() => setViewType('weekly')}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: viewType === 'weekly' ? '#3b82f6' : 'transparent',
                      color: viewType === 'weekly' ? 'white' : '#374151',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '500',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    Weekly
                  </button>
                </div>
                
                {/* Calendar Toggle Icon */}
                <button
                  onClick={() => setShowMiniCalendar(!showMiniCalendar)}
                  style={{
                    padding: '8px',
                    backgroundColor: showMiniCalendar ? '#3b82f6' : '#f3f4f6',
                    color: showMiniCalendar ? 'white' : '#374151',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  title={showMiniCalendar ? 'Hide Calendar' : 'Show Calendar'}
                >
                  📅
                </button>
              </div>
              
              {/* Date Navigation */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  onClick={() => setSelectedDate(subWeeks(selectedDate, 1))}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#f3f4f6',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: '#374151'
                  }}
                >
                  ‹‹ Week
                </button>
                <button
                  onClick={() => setSelectedDate(subDays(selectedDate, 1))}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#f3f4f6',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: '#374151'
                  }}
                >
                  ‹ Day
                </button>
                <button
                  onClick={() => setSelectedDate(new Date())}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  Today
                </button>
                <button
                  onClick={() => setSelectedDate(addDays(selectedDate, 1))}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#f3f4f6',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: '#374151'
                  }}
                >
                  Day ›
                </button>
                <button
                  onClick={() => setSelectedDate(addWeeks(selectedDate, 1))}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: '#f3f4f6',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: '#374151'
                  }}
                >
                  Week ››
                </button>
              </div>
            </div>

            {/* Mini Calendar */}
            {showMiniCalendar && (
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              padding: '12px',
              marginBottom: '12px',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              flexShrink: 0
            }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '16px', fontWeight: '600', color: '#111827' }}>
                  {format(selectedDate, 'MMMM yyyy')}
                </span>
              </div>
              
              {/* Week Days */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} style={{
                    padding: '4px',
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'center',
                    color: '#6b7280'
                  }}>
                    {day}
                  </div>
                ))}
              </div>
              
              {/* Calendar Days */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '2px' }}>
                {(() => {
                  const year = selectedDate.getFullYear();
                  const month = selectedDate.getMonth();
                  const firstDayOfMonth = new Date(year, month, 1);
                  const startDate = startOfWeek(firstDayOfMonth);
                  const days = [];
                  
                  for (let i = 0; i < 42; i++) {
                    const date = addDays(startDate, i);
                    const isCurrentMonth = date.getMonth() === month;
                    const isSelected = date.toDateString() === selectedDate.toDateString();
                    const isToday = date.toDateString() === new Date().toDateString();
                    
                    days.push(
                      <button
                        key={i}
                        onClick={() => setSelectedDate(new Date(date))}
                        style={{
                          padding: '6px',
                          fontSize: '12px',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          backgroundColor: isSelected 
                            ? '#3b82f6' 
                            : isToday 
                            ? '#dbeafe' 
                            : 'transparent',
                          color: isSelected 
                            ? '#ffffff' 
                            : isCurrentMonth 
                            ? '#111827' 
                            : '#9ca3af',
                          fontWeight: isSelected || isToday ? '600' : '400',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.backgroundColor = '#f3f4f6';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.backgroundColor = isToday ? '#dbeafe' : 'transparent';
                          }
                        }}
                      >
                        {date.getDate()}
                      </button>
                    );
                  }
                  
                  return days;
                })()}
              </div>
            </div>
            )}

            {/* Time Grid - Daily or Weekly View */}
            <SortableContext items={calendarEvents.map(e => e.id)}>
            {viewType === 'daily' ? (
              // Daily View
              <div style={{ 
                display: 'flex',
                gap: '0',
                position: 'relative',
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                flex: 1,
                minHeight: '70vh',
                maxHeight: '80vh'
              }}>
                <div style={{
                  display: 'flex',
                  width: '100%',
                  overflowY: 'auto'
                }}>
                {/* Time Labels Column */}
                <div style={{ width: '80px', backgroundColor: '#f9fafb' }}>
                  {hours.map((hour) => (
                    <div
                      key={hour}
                      style={{
                        height: '60px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        color: '#6b7280',
                        fontWeight: '500',
                        borderBottom: '1px solid #e5e7eb',
                        borderRight: '1px solid #e5e7eb',
                        textAlign: 'center',
                        minWidth: '60px',
                        backgroundColor: '#f9fafb'
                      }}
                    >
                      {
                        (() => {
                          if (hour === 0) return '12 AM';
                          if (hour === 12) return '12 PM';
                          if (hour < 12) return `${hour.toString().padStart(2, ' ')} AM`;
                          return `${(hour - 12).toString().padStart(2, ' ')} PM`;
                        })()
                      }
                    </div>
                  ))}
                </div>

                {/* Calendar Column */}
                <div style={{ flex: 1, position: 'relative' }}>
                  {/* Hour Slots */}
                  {hours.map((hour) => (
                    <DroppableTimeSlot 
                      key={`calendar-${hour}`} 
                      hour={hour} 
                      activeId={activeId}
                      hasConflict={hasConflictAtHour(hour)}
                    >
                      <div></div>
                    </DroppableTimeSlot>
                  ))}

                  {/* Current Time Line - Daily View */}
                  {isToday(selectedDate) && (
                    <div style={{
                      position: 'absolute',
                      top: `${getCurrentTimePosition()}px`,
                      left: '0',
                      right: '0',
                      height: '2px',
                      backgroundColor: '#ef4444',
                      zIndex: 20,
                      pointerEvents: 'none'
                    }}>
                      <div style={{
                        position: 'absolute',
                        left: '-6px',
                        top: '-4px',
                        width: '10px',
                        height: '10px',
                        backgroundColor: '#ef4444',
                        borderRadius: '50%'
                      }} />
                    </div>
                  )}

                  {/* Scheduled Events Overlay */}
                  <div style={{ 
                    position: 'absolute', 
                    top: 0, 
                    left: 0, 
                    right: 0, 
                    bottom: 0, 
                    pointerEvents: 'none',
                    padding: '0 12px'
                  }}>
                    {getEventsForSelectedDate().map((event) => {
                      const eventStyle = getEventStyle(event);
                      return (
                        <DraggableEvent
                          key={event.id}
                          event={event}
                          eventStyle={eventStyle}
                        />
                      );
                    })}
                  </div>
                </div>
                </div>
              </div>
            ) : (
              // Weekly View
              <div style={{ 
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#ffffff',
                borderRadius: '8px',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                flex: 1,
                minHeight: '70vh',
                maxHeight: '80vh'
              }}>
                {/* Week Header */}
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '80px repeat(7, 1fr)',
                  borderBottom: '2px solid #e5e7eb',
                  backgroundColor: '#f9fafb'
                }}>
                  <div style={{ padding: '12px', textAlign: 'center', fontSize: '12px', fontWeight: '600' }}></div>
                  {getWeekDays().map((day, index) => (
                    <div 
                      key={index}
                      style={{ 
                        padding: '12px 8px', 
                        textAlign: 'center', 
                        fontSize: '12px', 
                        fontWeight: '600',
                        color: day.toDateString() === new Date().toDateString() ? '#3b82f6' : '#374151',
                        borderRight: index < 6 ? '1px solid #e5e7eb' : 'none'
                      }}
                    >
                      <div>{format(day, 'EEE')}</div>
                      <div style={{ fontSize: '14px', marginTop: '2px' }}>{format(day, 'd')}</div>
                    </div>
                  ))}
                </div>

                {/* Weekly Time Grid */}
                <div style={{ display: 'flex', flex: 1, overflowY: 'auto' }}>
                  {/* Time Labels */}
                  <div style={{ width: '80px', backgroundColor: '#f9fafb' }}>
                    {hours.map((hour) => (
                      <div
                        key={hour}
                        style={{
                          height: '60px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          color: '#6b7280',
                          fontWeight: '500',
                          borderBottom: '1px solid #e5e7eb',
                          borderRight: '1px solid #e5e7eb',
                          backgroundColor: '#f9fafb'
                        }}
                      >
                        {
                          (() => {
                            if (hour === 0) return '12 AM';
                            if (hour === 12) return '12 PM';
                            if (hour < 12) return `${hour.toString().padStart(2, ' ')} AM`;
                            return `${(hour - 12).toString().padStart(2, ' ')} PM`;
                          })()
                        }
                      </div>
                    ))}
                  </div>

                  {/* Days Grid */}
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(7, 1fr)',
                    flex: 1
                  }}>
                    {getWeekDays().map((day, dayIndex) => (
                      <div 
                        key={dayIndex}
                        style={{ 
                          position: 'relative',
                          borderRight: dayIndex < 6 ? '1px solid #e5e7eb' : 'none'
                        }}
                      >
                        {/* Hour slots for this day */}
                        {hours.map((hour) => (
                          <DroppableTimeSlot 
                            key={`weekly-${dayIndex}-${hour}`}
                            id={`weekly-${dayIndex}-${hour}`}
                            hour={hour} 
                            activeId={activeId}
                            hasConflict={(() => {
                              if (!activeId) return false;
                              
                              const task = tasks.find(t => t.id === activeId);
                              if (!task) return false;
                              
                              const startTime = new Date(day);
                              startTime.setHours(hour, 0, 0, 0);
                              
                              const taskHours = Math.floor(task.duration);
                              const taskMinutes = (task.duration - taskHours) * 60;
                              
                              const endTime = new Date(startTime);
                              endTime.setHours(startTime.getHours() + taskHours, startTime.getMinutes() + taskMinutes);
                              
                              return calendarEvents.some(event => {
                                if (event.startTime.toDateString() !== day.toDateString()) return false;
                                return (
                                  (startTime >= event.startTime && startTime < event.endTime) ||
                                  (endTime > event.startTime && endTime <= event.endTime) ||
                                  (startTime <= event.startTime && endTime >= event.endTime)
                                );
                              });
                            })()}
                          >
                            <div></div>
                          </DroppableTimeSlot>
                        ))}
                        
                        {/* Current Time Line - Weekly View */}
                        {isToday(day) && (
                          <div style={{
                            position: 'absolute',
                            top: `${getCurrentTimePosition()}px`,
                            left: '0',
                            right: '0',
                            height: '2px',
                            backgroundColor: '#ef4444',
                            zIndex: 25,
                            pointerEvents: 'none'
                          }}>
                            <div style={{
                              position: 'absolute',
                              left: '2px',
                              top: '-4px',
                              width: '8px',
                              height: '8px',
                              backgroundColor: '#ef4444',
                              borderRadius: '50%'
                            }} />
                          </div>
                        )}
                        
                        {/* Events for this day */}
                        <div style={{ 
                          position: 'absolute', 
                          top: 0, 
                          left: 0, 
                          right: 0, 
                          bottom: 0, 
                          pointerEvents: 'none'
                        }}>
                          {getEventsForDate(day).map((event) => {
                            const eventStyle = getWeeklyEventStyle(event, 100);
                            return (
                              <WeeklyDraggableEvent
                                key={event.id}
                                event={event}
                                eventStyle={eventStyle}
                              />
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Instructions */}
            {viewType === 'daily' && (
              <div style={{ 
                marginTop: '16px', 
                padding: '12px 16px', 
                backgroundColor: '#f0f9ff', 
                borderRadius: '6px',
                fontSize: '14px',
                color: '#1e40af'
              }}>
                💡 <strong>How to use:</strong> Drag tasks from the left panel and drop them onto time slots.
              </div>
            )}
            {viewType === 'weekly' && (
              <div style={{ 
                marginTop: '16px', 
                padding: '12px 16px', 
                backgroundColor: '#f0f9ff', 
                borderRadius: '6px',
                fontSize: '14px',
                color: '#1e40af'
              }}>
                📅 <strong>Weekly View:</strong> View all your events across the week. Switch to daily view to add or edit tasks.
              </div>
            )}
            </SortableContext>
          </div>
        </div>
      </div>

      <DragOverlay>
        {activeId ? (
          <div style={{
            padding: '16px',
            backgroundColor: '#ffffff',
            border: '2px solid #3b82f6',
            borderRadius: '8px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            transform: 'rotate(5deg)',
            opacity: 0.9
          }}>
            <div style={{ fontWeight: '600', color: '#1e40af' }}>
              {tasks.find(t => t.id === activeId)?.title || 
               calendarEvents.find(e => e.id === activeId)?.title || 
               'Item'}
            </div>
          </div>
        ) : null}
      </DragOverlay>

      {/* Add Event Modal */}
      {showAddEventModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '24px',
            width: '500px',
            maxHeight: '80vh',
            overflow: 'auto',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600', margin: 0, color: '#111827' }}>Add New Milestone</h2>
              <button
                onClick={() => setShowAddEventModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  color: '#6b7280',
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                ×
              </button>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '6px', color: '#374151' }}>
                Milestone Title
              </label>
              <input
                type="text"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                placeholder="Enter milestone title..."
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  outline: 'none'
                }}
              />
            </div>


            <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '6px', color: '#374151' }}>
                  Estimated Duration (hours)
                </label>
                <input
                  type="number"
                  min="0.5"
                  max="12"
                  step="0.5"
                  value={newEvent.duration}
                  onChange={(e) => setNewEvent({ ...newEvent, duration: parseFloat(e.target.value) })}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
              </div>

              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '6px', color: '#374151' }}>
                  Category
                </label>
                <select
                  value={newEvent.category}
                  onChange={(e) => setNewEvent({ ...newEvent, category: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    outline: 'none',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <option value="Meeting">🤝 Meeting</option>
                  <option value="Work">💼 Work</option>
                  <option value="Personal">🏠 Personal</option>
                  <option value="Health">🏃 Health</option>
                  <option value="Education">📚 Education</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '6px', color: '#374151' }}>
                  Priority
                </label>
                <select
                  value={newEvent.priority}
                  onChange={(e) => setNewEvent({ ...newEvent, priority: e.target.value as 'Low' | 'Medium' | 'High' })}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    outline: 'none',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <option value="Low">🟢 Low Priority</option>
                  <option value="Medium">🟡 Medium Priority</option>
                  <option value="High">🔴 High Priority</option>
                </select>
              </div>

              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', marginBottom: '6px', color: '#374151' }}>
                  Complexity
                </label>
                <select
                  value={newEvent.complexity}
                  onChange={(e) => setNewEvent({ ...newEvent, complexity: e.target.value as 'Low' | 'Medium' | 'High' })}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    outline: 'none',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <option value="Low">⭐ Low Complexity</option>
                  <option value="Medium">⭐⭐ Medium Complexity</option>
                  <option value="High">⭐⭐⭐ High Complexity</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button
                onClick={() => setShowAddEventModal(false)}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleAddEvent}
                style={{
                  flex: 1,
                  padding: '10px 16px',
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
              >
                Add Milestone
              </button>
            </div>
          </div>
        </div>
      )}
    </DndContext>
  );
};

export default ModernCalendarView;