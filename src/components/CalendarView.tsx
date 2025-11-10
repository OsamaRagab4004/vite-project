import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { format } from 'date-fns';

interface Task {
  id: string;
  title: string;
  dueDate: string;
  duration: string;
  category: string;
  tags: string[];
}

interface CalendarEvent {
  id: string;
  title: string;
  startTime: Date;
  endTime: Date;
  category: string;
  color: string;
}

interface CalendarViewProps {
  onSettingsClick?: () => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ onSettingsClick }) => {
  console.log('CalendarView component rendering...');

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 'task-1',
      title: 'Review Q3 Report',
      dueDate: 'Sep 12, 2025',
      duration: '2h 30m',
      category: 'Marketing',
      tags: ['Marketing', 'High Priority']
    },
    {
      id: 'task-2',
      title: 'Prepare Project Proposal',
      dueDate: 'Sep 10, 2025',
      duration: '3h',
      category: 'Sales',
      tags: ['Sales', 'Client Meeting']
    },
    {
      id: 'task-3',
      title: 'Update Website Content',
      dueDate: 'Sep 11, 2025',
      duration: '3h 45m',
      category: 'Development',
      tags: ['Development']
    },
    {
      id: 'task-4',
      title: 'Finalize Budget for Q4',
      dueDate: 'Sep 13, 2025',
      duration: '3h 15m',
      category: 'Finance',
      tags: ['Finance', 'Urgent']
    },
    {
      id: 'task-5',
      title: 'Team Onboarding Session',
      dueDate: 'Sep 14, 2025',
      duration: '1h',
      category: 'HR',
      tags: ['HR', 'Internal']
    }
  ]);

  const [isDragging, setIsDragging] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([
    {
      id: 'event-1',
      title: 'Morning Standup',
      startTime: new Date(2025, 8, 17, 9, 0),
      endTime: new Date(2025, 8, 17, 9, 30),
      category: 'Meeting',
      color: '#10b981'
    },
    {
      id: 'event-2',
      title: 'Client Demo',
      startTime: new Date(2025, 8, 17, 10, 0),
      endTime: new Date(2025, 8, 17, 11, 0),
      category: 'Client',
      color: '#10b981'
    },
    {
      id: 'event-3',
      title: 'Lunch Break',
      startTime: new Date(2025, 8, 17, 12, 0),
      endTime: new Date(2025, 8, 17, 13, 0),
      category: 'Break',
      color: '#10b981'
    },
    {
      id: 'event-4',
      title: 'Project Deep Dive',
      startTime: new Date(2025, 8, 17, 13, 0),
      endTime: new Date(2025, 8, 17, 15, 0),
      category: 'Development',
      color: '#3b82f6'
    },
    {
      id: 'event-5',
      title: 'Code Review',
      startTime: new Date(2025, 8, 17, 17, 0),
      endTime: new Date(2025, 8, 17, 18, 0),
      category: 'Development',
      color: '#6b7280'
    },
    {
      id: 'event-6',
      title: 'Planning Session',
      startTime: new Date(2025, 8, 17, 18, 0),
      endTime: new Date(2025, 8, 17, 19, 0),
      category: 'Planning',
      color: '#6b7280'
    }
  ]);

  const today = new Date(2025, 8, 17); // Wednesday, September 17, 2025

  const hours = Array.from({ length: 12 }, (_, i) => i + 12); // 12 AM to 11 PM

  const onDragStart = () => {
    setIsDragging(true);
  };

  const onDragEnd = (result: DropResult) => {
    setIsDragging(false);
    const { destination, source } = result;

    console.log('Drag ended:', { destination, source, draggableId: result.draggableId });

    if (!destination) {
      console.log('No destination, drag cancelled');
      return;
    }

    // If dropped on calendar
    if (destination.droppableId.startsWith('calendar-')) {
      const taskId = result.draggableId;
      const task = tasks.find(t => t.id === taskId);
      
      console.log('Task being dragged:', task);
      
      if (!task) {
        console.log('Task not found');
        return;
      }

      const hourIndex = parseInt(destination.droppableId.split('-')[1]);
      console.log('Dropping at hour:', hourIndex);
      
      const startTime = new Date(today);
      startTime.setHours(hourIndex, 0, 0, 0);
      
      // Parse duration (e.g., "2h 30m" or "1h")
      const durationMatch = task.duration.match(/(\d+)h\s*(\d+)?m?/);
      const hours = durationMatch ? parseInt(durationMatch[1]) : 1;
      const minutes = durationMatch && durationMatch[2] ? parseInt(durationMatch[2]) : 0;
      
      const endTime = new Date(startTime);
      endTime.setHours(startTime.getHours() + hours, startTime.getMinutes() + minutes);

      const colors: { [key: string]: string } = {
        'Marketing': '#ef4444',
        'Sales': '#f59e0b',
        'Development': '#3b82f6',
        'Finance': '#8b5cf6',
        'HR': '#ec4899',
        'Meeting': '#10b981'
      };

      const newEvent: CalendarEvent = {
        id: `event-${Date.now()}`,
        title: task.title,
        startTime,
        endTime,
        category: task.category,
        color: colors[task.category] || '#6b7280'
      };

      console.log('Creating new event:', newEvent);

      setCalendarEvents(prevEvents => {
        const updatedEvents = [...prevEvents, newEvent];
        console.log('Updated events:', updatedEvents);
        return updatedEvents;
      });
      
      setTasks(prevTasks => {
        const updatedTasks = prevTasks.filter(t => t.id !== taskId);
        console.log('Updated tasks:', updatedTasks);
        return updatedTasks;
      });
    }
  };

  const getEventStyle = (event: CalendarEvent) => {
    const startHour = event.startTime.getHours();
    const startMinute = event.startTime.getMinutes();
    const endHour = event.endTime.getHours();
    const endMinute = event.endTime.getMinutes();

    const startPosition = ((startHour - 12) * 60 + startMinute);
    const duration = ((endHour - startHour) * 60 + (endMinute - startMinute));
    
    const hourHeight = 60; // pixels per hour
    const top = (startPosition / 60) * hourHeight;
    const height = (duration / 60) * hourHeight;

    return {
      top: `${top}px`,
      height: `${height}px`,
      backgroundColor: event.color,
    };
  };

  return (
    <DragDropContext onDragStart={onDragStart} onDragEnd={onDragEnd}>
      <div style={{
        display: 'flex',
        height: '100vh',
        backgroundColor: '#f9fafb',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}>
        {/* Sidebar */}
        <div style={{
          width: '250px',
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e5e7eb',
          display: 'flex',
          flexDirection: 'column',
          padding: '16px 0'
        }}>
          <div style={{ padding: '0 16px', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                backgroundColor: '#3b82f6',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                color: 'white'
              }}>
                📅
              </div>
              <h1 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>Flowna</h1>
            </div>
          </div>

          <nav style={{ flex: 1, overflowY: 'auto' }}>
            {[
              { icon: '📊', label: 'Kanban Board' },
              { icon: '📅', label: 'Calendars' },
              { icon: '🎓', label: 'My Courses' },
              { icon: '🔄', label: 'Review Sessions' },
              { icon: '⏱️', label: 'Time Tracking' },
              { icon: '📈', label: 'Performance Insights' },
              { icon: '🤖', label: 'AI Calm Space' },
              { icon: '🏢', label: 'Workspace' },
              { icon: '⚙️', label: 'Goals' },
              { icon: '✅', label: 'Reschedulable Tasks', active: true },
              { icon: '💬', label: 'My Rooms' },
              { icon: '📝', label: 'Notes System' },
              { icon: '🎯', label: 'Exams' },
              { icon: '📚', label: '1v1 Sessions' },
              { icon: '🌊', label: 'Flows' },
              { icon: '📆', label: 'Upcoming Events' },
              { icon: '📁', label: 'Files' },
              { icon: '🎓', label: 'Generate Courses' },
              { icon: '🤖', label: 'AI Agent' },
              { icon: '✅', label: 'Task Manager' }
            ].map((item, index) => (
              <div
                key={index}
                style={{
                  padding: '10px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  backgroundColor: item.active ? '#dbeafe' : 'transparent',
                  color: item.active ? '#1e40af' : '#4b5563',
                  fontSize: '14px',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  if (!item.active) e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
                onMouseLeave={(e) => {
                  if (!item.active) e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </nav>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Tasks List */}
          <div style={{
            width: '400px',
            backgroundColor: '#ffffff',
            borderRight: '1px solid #e5e7eb',
            padding: '24px',
            overflowY: 'auto'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px', color: '#111827' }}>
              Needs Rescheduling
            </h2>

            <Droppable droppableId="tasks">
              {(provided) => (
                <div 
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                >
                  {tasks.map((task, index) => (
                    <Draggable key={task.id} draggableId={task.id} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        ...provided.draggableProps.style,
                        padding: '16px',
                        backgroundColor: snapshot.isDragging ? '#dbeafe' : '#ffffff',
                        border: snapshot.isDragging ? '2px solid #3b82f6' : '1px solid #e5e7eb',
                        borderRadius: '8px',
                        boxShadow: snapshot.isDragging 
                          ? '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' 
                          : '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                        cursor: snapshot.isDragging ? 'grabbing' : 'grab',
                        transition: snapshot.isDragging ? 'none' : 'all 0.2s ease',
                        transform: snapshot.isDragging 
                          ? `${provided.draggableProps.style?.transform} rotate(2deg)` 
                          : provided.draggableProps.style?.transform,
                        zIndex: snapshot.isDragging ? 1000 : 'auto'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h3 style={{ 
                          fontSize: '16px', 
                          fontWeight: '500', 
                          margin: '0 0 8px 0', 
                          color: snapshot.isDragging ? '#1e40af' : '#111827'
                        }}>
                          {task.title}
                        </h3>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          {snapshot.isDragging && (
                            <div style={{
                              fontSize: '12px',
                              color: '#3b82f6',
                              fontWeight: '500',
                              marginRight: '8px'
                            }}>
                              Drag to calendar →
                            </div>
                          )}
                          <button style={{
                            background: 'none',
                            border: 'none',
                            fontSize: '18px',
                            color: '#9ca3af',
                            cursor: 'pointer'
                          }}>⋮</button>
                        </div>
                      </div>
                      
                      <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '8px' }}>
                        <div>Due: {task.dueDate}</div>
                        <div>Duration: {task.duration}</div>
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {task.tags.map((tag, idx) => {
                          const colors: { [key: string]: string } = {
                            'Marketing': '#fef2f2',
                            'Sales': '#fef3c7',
                            'Development': '#eff6ff',
                            'Finance': '#f3e8ff',
                            'HR': '#fdf2f8',
                            'High Priority': '#fef2f2',
                            'Client Meeting': '#f0fdf4',
                            'Urgent': '#fef2f2',
                            'Internal': '#f8fafc'
                          };
                          
                          return (
                            <span
                              key={idx}
                              style={{
                                padding: '4px 8px',
                                fontSize: '11px',
                                backgroundColor: colors[tag] || '#f3f4f6',
                                color: '#4b5563',
                                borderRadius: '4px',
                                fontWeight: '500'
                              }}
                            >
                              {tag}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>

            {/* Action Buttons */}
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button style={{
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
              }}>
                <span>🤖</span>
                Region with AI
              </button>

              <button style={{
                padding: '12px',
                backgroundColor: 'transparent',
                color: '#374151',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span>Open Task Manager</span>
                <span>🔧</span>
              </button>

              <button style={{
                padding: '12px',
                backgroundColor: 'transparent',
                color: '#374151',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span>Open Kanban Board</span>
                <span>👥</span>
              </button>

              <button style={{
                padding: '12px',
                backgroundColor: 'transparent',
                color: '#374151',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span>Pending Sessions</span>
                <span>⏬</span>
              </button>
            </div>
          </div>

          {/* Calendar */}
          <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
            {/* Calendar Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div>
                <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '4px', color: '#111827' }}>
                  Your Schedule
                </h2>
                <p style={{ fontSize: '16px', color: '#6b7280', margin: 0 }}>
                  {format(today, 'EEEE, MMMM dd, yyyy')}
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {onSettingsClick && (
                  <button 
                    onClick={onSettingsClick}
                    style={{
                      padding: '8px 16px',
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <span style={{ fontSize: '18px' }}>⚙️</span>
                    Settings
                  </button>
                )}
                <button style={{
                  padding: '8px 12px',
                  backgroundColor: 'transparent',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}>
                  ‹
                </button>
                <button style={{
                  padding: '8px 16px',
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  Today
                </button>
                <button style={{
                  padding: '8px 12px',
                  backgroundColor: 'transparent',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}>
                  ›
                </button>

                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#e0e7ff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: '12px'
                }}>
                  <span style={{ fontSize: '18px' }}>👤</span>
                </div>
              </div>
            </div>

            {/* Time Grid */}
            <div style={{ 
              display: 'flex',
              gap: '0',
              position: 'relative',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
              overflow: 'hidden'
            }}>
              {/* Time Labels Column */}
              <div style={{ width: '80px', backgroundColor: '#f9fafb', borderRight: '1px solid #e5e7eb' }}>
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
                      borderBottom: '1px solid #e5e7eb'
                    }}
                  >
                    {hour === 12 ? '12 PM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
                  </div>
                ))}
              </div>

              {/* Calendar Column */}
              <div style={{ flex: 1, position: 'relative' }}>
                {/* Hour Slots */}
                {hours.map((hour) => (
                  <Droppable key={`hour-${hour}`} droppableId={`calendar-${hour}`}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        style={{
                          height: '60px',
                          borderBottom: '1px solid #e5e7eb',
                          backgroundColor: snapshot.isDraggingOver ? '#dbeafe' : '#ffffff',
                          transition: 'background-color 0.2s ease',
                          position: 'relative',
                          display: 'flex',
                          alignItems: 'center',
                          padding: '0 12px'
                        }}
                      >
                        {snapshot.isDraggingOver && (
                          <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            fontSize: '12px',
                            color: '#3b82f6',
                            fontWeight: '500',
                            pointerEvents: 'none'
                          }}>
                            Drop task here for {hour === 12 ? '12 PM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
                          </div>
                        )}
                        <div style={{ display: 'none' }}>{provided.placeholder}</div>
                      </div>
                    )}
                  </Droppable>
                ))}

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
                  {calendarEvents.map((event) => {
                    const eventStyle = getEventStyle(event);
                    return (
                      <div
                        key={event.id}
                        style={{
                          position: 'absolute',
                          left: '16px',
                          right: '16px',
                          top: eventStyle.top,
                          height: eventStyle.height,
                          backgroundColor: event.color,
                          borderRadius: '6px',
                          padding: '8px 12px',
                          color: 'white',
                          fontSize: '13px',
                          fontWeight: '500',
                          pointerEvents: 'auto',
                          cursor: 'pointer',
                          boxShadow: '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
                          overflow: 'hidden',
                          zIndex: 10
                        }}
                        onDoubleClick={() => {
                          // Remove event and add back to tasks
                          const newTask: Task = {
                            id: `task-${Date.now()}`,
                            title: event.title,
                            dueDate: format(event.startTime, 'MMM dd, yyyy'),
                            duration: `${Math.floor((event.endTime.getTime() - event.startTime.getTime()) / 60000 / 60)}h`,
                            category: event.category,
                            tags: [event.category]
                          };
                          setTasks([...tasks, newTask]);
                          setCalendarEvents(calendarEvents.filter(e => e.id !== event.id));
                        }}
                      >
                        <div style={{ fontWeight: '600', marginBottom: '2px' }}>{event.title}</div>
                        <div style={{ fontSize: '11px', opacity: 0.9 }}>
                          {format(event.startTime, 'h:mm a')} - {format(event.endTime, 'h:mm a')}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div style={{ 
              marginTop: '16px', 
              padding: '12px 16px', 
              backgroundColor: '#f0f9ff', 
              borderRadius: '6px',
              fontSize: '14px',
              color: '#1e40af'
            }}>
              💡 <strong>How to use:</strong> Drag tasks from the left panel and drop them onto time slots. Double-click scheduled events to move them back to tasks.
            </div>

            {/* Debug Info */}
            <div style={{ 
              marginTop: '16px', 
              padding: '12px 16px', 
              backgroundColor: isDragging ? '#ecfdf5' : '#f9fafb', 
              borderRadius: '6px',
              fontSize: '12px',
              color: isDragging ? '#16a34a' : '#6b7280',
              border: isDragging ? '1px solid #bbf7d0' : '1px solid transparent'
            }}>
              📊 <strong>Status:</strong> {tasks.length} tasks remaining • {calendarEvents.length} events scheduled
              {isDragging && <span style={{ marginLeft: '8px', fontWeight: '600' }}>🎯 Drop zone active!</span>}
            </div>
          </div>
        </div>
      </div>
    </DragDropContext>
  );
};

export default CalendarView;
