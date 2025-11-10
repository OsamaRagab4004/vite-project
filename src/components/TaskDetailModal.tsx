import React, { useState } from 'react';
import { Task } from './KanbanView';

interface TaskDetailModalProps {
  task: Task | null;
  onClose: () => void;
  onTaskUpdate?: (updatedTask: Task) => void;
  onTopicClick?: (topic: string) => void;
}

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ task, onClose, onTaskUpdate, onTopicClick }) => {
  if (!task) return null;

  // State for interactive elements
  const [checklistItems, setChecklistItems] = useState([
    { id: 'check-1', text: 'Outline user states (logged in, logged out, forgotten password)', checked: true },
    { id: 'check-2', text: 'Integrate with design system components', checked: false },
  ]);

  const [attachments, setAttachments] = useState([
    { name: 'UserFlow_Auth_v1.fig', size: '2.3 MB', type: 'figma' },
    { name: 'AuthWireframes.png', size: '850 KB', type: 'image' },
    { name: 'RequirementsDoc.pdf', size: '1.1 MB', type: 'pdf' },
  ]);

  const [comments, setComments] = useState([
    {
      id: 1,
      author: 'Alice Johnson',
      avatar: 'AJ',
      date: '2 days ago',
      text: "I've started drafting the initial states for authentication. Focusing on edge cases first.",
    },
  ]);

  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const [activeView, setActiveView] = useState('details'); // 'details', 'aiChat', 'notes'

  const [notes, setNotes] = useState([
    { id: 1, title: 'Initial thoughts', description: 'This is the first note for this task.', date: '2025-11-01' }
  ]);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteDescription, setNewNoteDescription] = useState('');

  const [aiChatMessages, setAiChatMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      message: `Hello! I'm here to help you with the "${task.title}" milestone. What would you like to discuss?`,
      timestamp: new Date().toISOString()
    }
  ]);
  const [aiChatInput, setAiChatInput] = useState('');

  // Handler functions
  const handleAddNote = () => {
    if (newNoteTitle.trim() && newNoteDescription.trim()) {
      const newNote = {
        id: notes.length + 1,
        title: newNoteTitle,
        description: newNoteDescription,
        date: new Date().toISOString().split('T')[0],
      };
      setNotes(prev => [...prev, newNote]);
      setNewNoteTitle('');
      setNewNoteDescription('');
    }
  };

  const handleChecklistToggle = (itemId: string) => {
    setChecklistItems(prev => 
      prev.map(item => 
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        author: 'Current User',
        avatar: 'CU',
        date: 'just now',
        text: newComment,
      };
      setComments(prev => [...prev, comment]);
      setNewComment('');
    }
  };

  const handleSaveTask = () => {
    if (onTaskUpdate) {
      onTaskUpdate({
        ...task,
        title: editedTitle,
        description: editedDescription,
      });
    }
    setIsEditing(false);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const newAttachment = {
        name: file.name,
        size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
        type: file.type.includes('image') ? 'image' : 'file',
      };
      setAttachments(prev => [...prev, newAttachment]);
    }
  };

  const handleSendAIMessage = () => {
    if (aiChatInput.trim()) {
      // Add user message
      const userMessage = {
        id: aiChatMessages.length + 1,
        sender: 'user',
        message: aiChatInput,
        timestamp: new Date().toISOString()
      };
      
      setAiChatMessages(prev => [...prev, userMessage]);
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: aiChatMessages.length + 2,
          sender: 'ai',
          message: `Thank you for your question about "${aiChatInput}". For the "${task.title}" milestone, I suggest considering the user experience flow, technical requirements, and potential edge cases. Would you like me to elaborate on any specific aspect?`,
          timestamp: new Date().toISOString()
        };
        setAiChatMessages(prev => [...prev, aiResponse]);
      }, 1000);
      
      setAiChatInput('');
    }
  };

  const handleTopicClick = (topic: string) => {
    if (onTopicClick) {
      onTopicClick(topic);
    } else {
      console.log('Navigating to topic:', topic);
      alert(`Navigate to topic: ${topic}`);
    }
  };

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'High': return { color: '#dc2626', backgroundColor: '#fef2f2' };
      default: return { color: '#64748b', backgroundColor: '#f1f5f9' };
    }
  };

  return (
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
      zIndex: 1000,
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
        width: '90%',
        maxWidth: '1000px',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}>
        {/* Close Button */}
        <button onClick={onClose} style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '24px',
          color: '#9ca3af',
          zIndex: 10,
        }}>
          &times;
        </button>

        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {activeView === 'aiChat' ? (
            // AI Chat Interface
            <div style={{ flex: 1, padding: '32px', display: 'flex', flexDirection: 'column' }}>
              {/* Chat Header */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #e5e7eb', paddingBottom: '16px' }}>
                <button 
                  onClick={() => setActiveView('details')}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '18px',
                    color: '#6b7280',
                    marginRight: '12px',
                    padding: '4px'
                  }}
                >
                  ← Back
                </button>
                <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#111827', margin: 0 }}>
                  AI Assistant - {task.title}
                </h2>
              </div>

              {/* Chat Messages */}
              <div style={{ flex: 1, overflowY: 'auto', marginBottom: '16px', minHeight: '400px' }}>
                {aiChatMessages.map((msg) => (
                  <div key={msg.id} style={{ marginBottom: '16px', display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                    <div style={{
                      maxWidth: '70%',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      backgroundColor: msg.sender === 'user' ? '#3b82f6' : '#f3f4f6',
                      color: msg.sender === 'user' ? 'white' : '#374151'
                    }}>
                      {msg.sender === 'ai' && (
                        <div style={{ fontWeight: '600', marginBottom: '4px', fontSize: '12px', color: '#6b7280' }}>
                          AI Assistant
                        </div>
                      )}
                      <div style={{ fontSize: '14px', lineHeight: '1.5' }}>{msg.message}</div>
                      <div style={{ 
                        fontSize: '11px', 
                        marginTop: '4px', 
                        color: msg.sender === 'user' ? 'rgba(255,255,255,0.7)' : '#9ca3af' 
                      }}>
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end' }}>
                <textarea
                  value={aiChatInput}
                  onChange={(e) => setAiChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendAIMessage();
                    }
                  }}
                  placeholder="Ask me anything about this milestone..."
                  style={{
                    flex: 1,
                    minHeight: '60px',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #d1d5db',
                    fontSize: '14px',
                    resize: 'none'
                  }}
                />
                <button
                  onClick={handleSendAIMessage}
                  disabled={!aiChatInput.trim()}
                  style={{
                    backgroundColor: aiChatInput.trim() ? '#3b82f6' : '#9ca3af',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '12px 20px',
                    cursor: aiChatInput.trim() ? 'pointer' : 'not-allowed',
                    fontWeight: '500'
                  }}
                >
                  Send
                </button>
              </div>
            </div>
          ) : activeView === 'notes' ? (
            // Notes Interface
            <div style={{ flex: 1, padding: '32px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
              {/* Notes Header */}
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid #e5e7eb', paddingBottom: '16px' }}>
                <button 
                  onClick={() => setActiveView('details')}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '18px',
                    color: '#6b7280',
                    marginRight: '12px',
                    padding: '4px'
                  }}
                >
                  ← Back
                </button>
                <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#111827', margin: 0 }}>
                  Notes - {task.title}
                </h2>
              </div>

              {/* Add Note Form */}
              <div style={{ marginBottom: '24px', borderBottom: '1px solid #e5e7eb', paddingBottom: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 12px 0' }}>Add a New Note</h3>
                <input
                  type="text"
                  placeholder="Note Title"
                  value={newNoteTitle}
                  onChange={(e) => setNewNoteTitle(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', marginBottom: '12px', fontSize: '14px' }}
                />
                <textarea
                  placeholder="Note Description"
                  value={newNoteDescription}
                  onChange={(e) => setNewNoteDescription(e.target.value)}
                  style={{ width: '100%', minHeight: '80px', padding: '10px', borderRadius: '8px', border: '1px solid #d1d5db', marginBottom: '12px', fontSize: '14px', resize: 'vertical' }}
                />
                <button
                  onClick={handleAddNote}
                  disabled={!newNoteTitle.trim() || !newNoteDescription.trim()}
                  style={{
                    backgroundColor: (newNoteTitle.trim() && newNoteDescription.trim()) ? '#3b82f6' : '#9ca3af',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '10px 20px',
                    cursor: (newNoteTitle.trim() && newNoteDescription.trim()) ? 'pointer' : 'not-allowed',
                    fontWeight: '500'
                  }}
                >
                  Save Note
                </button>
              </div>

              {/* Notes List */}
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 16px 0' }}>Existing Notes</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {notes.map(note => (
                  <div key={note.id} style={{ backgroundColor: '#f9fafb', padding: '16px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h4 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937', margin: 0 }}>{note.title}</h4>
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>{note.date}</span>
                    </div>
                    <p style={{ fontSize: '14px', color: '#4b5563', margin: 0, lineHeight: '1.5' }}>{note.description}</p>
                  </div>
                ))}
                {notes.length === 0 && (
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>No notes have been added yet.</p>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Main Content - Task Details */}
              <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              {isEditing ? (
                <input
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  style={{ fontSize: '28px', fontWeight: '700', color: '#111827', border: '1px solid #d1d5db', borderRadius: '4px', padding: '4px' }}
                />
              ) : (
                <h1 
                  style={{ fontSize: '28px', fontWeight: '700', color: '#111827', margin: 0, cursor: 'pointer' }}
                  onClick={() => setIsEditing(true)}
                >
                  {editedTitle}
                </h1>
              )}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                {isEditing && (
                  <button onClick={handleSaveTask} style={{
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}>
                    Save
                  </button>
                )}
                <span style={{
                  ...getPriorityStyles(task.priority),
                  padding: '4px 12px',
                  borderRadius: '16px',
                  fontSize: '12px',
                  fontWeight: '600',
                }}>
                  {task.priority}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>25.09.2025 10:00 - 11:30</p>

            <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginTop: '24px' }}>Description</h2>
            {isEditing ? (
              <textarea
                value={editedDescription}
                onChange={(e) => setEditedDescription(e.target.value)}
                style={{ 
                  width: '100%', 
                  minHeight: '60px', 
                  padding: '8px', 
                  borderRadius: '4px', 
                  border: '1px solid #d1d5db', 
                  fontSize: '14px', 
                  marginTop: '8px',
                  resize: 'vertical'
                }}
              />
            ) : (
              <p 
                style={{ fontSize: '14px', color: '#4b5563', lineHeight: 1.6, marginTop: '8px', cursor: 'pointer' }}
                onClick={() => setIsEditing(true)}
              >
                {editedDescription}
              </p>
            )}

            <div style={{ display: 'flex', gap: '32px', marginTop: '24px', fontSize: '14px', color: '#4b5563' }}>
              <div><strong>Due:</strong> September 25, 2024</div>
              <div><strong>Assigned to:</strong> {task.assignee}</div>
            </div>

            <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginTop: '24px' }}>Tags</h2>
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              {['Assignment', 'Frontend', 'Research'].map(tag => (
                <span key={tag} style={{ backgroundColor: '#f3f4f6', color: '#4b5563', padding: '4px 12px', borderRadius: '16px', fontSize: '12px' }}>{tag}</span>
              ))}
            </div>

            {/* Related Topics Section */}
            {task.topics && task.topics.length > 0 && (
              <>
                <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginTop: '24px' }}>Related Topics</h2>
                <div style={{ marginTop: '12px' }}>
                  <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '12px' }}>
                    Click on any topic below to explore related learning materials and resources.
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {task.topics.map((topic, index) => (
                      <button
                        key={index}
                        onClick={() => handleTopicClick(topic)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          width: '100%',
                          padding: '12px 16px',
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontSize: '14px',
                          color: '#374151',
                          transition: 'all 0.2s ease',
                          textAlign: 'left'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = '#f1f5f9';
                          e.currentTarget.style.borderColor = '#cbd5e1';
                          e.currentTarget.style.transform = 'translateY(-1px)';
                          e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = '#f8fafc';
                          e.currentTarget.style.borderColor = '#e2e8f0';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <span 
                            className="material-icons-outlined" 
                            style={{ 
                              fontSize: '18px', 
                              color: '#3b82f6',
                              backgroundColor: '#eff6ff',
                              padding: '4px',
                              borderRadius: '4px'
                            }}
                          >
                            topic
                          </span>
                          <span style={{ fontWeight: '500' }}>{topic}</span>
                        </div>
                        <span 
                          className="material-icons-outlined" 
                          style={{ 
                            fontSize: '16px', 
                            color: '#9ca3af',
                            transition: 'transform 0.2s ease'
                          }}
                        >
                          arrow_forward_ios
                        </span>
                      </button>
                    ))}
                  </div>
                  
                  {/* Topics Stats */}
                  <div style={{ 
                    marginTop: '16px', 
                    padding: '12px 16px', 
                    backgroundColor: '#f0f9ff', 
                    borderRadius: '8px',
                    border: '1px solid #e0f2fe'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="material-icons-outlined" style={{ fontSize: '16px', color: '#0284c7' }}>
                        info
                      </span>
                      <span style={{ fontSize: '13px', color: '#0c4a6e', fontWeight: '500' }}>
                        {task.topics.length} related topic{task.topics.length > 1 ? 's' : ''} available for this task
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}

            <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginTop: '24px' }}>Checklist</h2>
            <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {checklistItems.map(item => (
                <label key={item.id} style={{ display: 'flex', alignItems: 'center', fontSize: '14px', cursor: 'pointer' }}>
                  <input 
                    type="checkbox" 
                    checked={item.checked} 
                    onChange={() => handleChecklistToggle(item.id)}
                    style={{ marginRight: '8px', cursor: 'pointer' }} 
                  />
                  <span style={{ textDecoration: item.checked ? 'line-through' : 'none', color: item.checked ? '#9ca3af' : '#374151' }}>
                    {item.text}
                  </span>
                </label>
              ))}
            </div>

            <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginTop: '24px' }}>Attached Files</h2>
            <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {attachments.map((file, index) => (
                <div key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '14px', color: '#4b5563' }}>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <span className="material-icons-outlined" style={{ marginRight: '8px' }}>attachment</span>
                    {file.name} ({file.size})
                  </div>
                  <button 
                    onClick={() => setAttachments(prev => prev.filter((_, i) => i !== index))}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <input
                type="file"
                onChange={handleFileUpload}
                style={{ marginTop: '8px' }}
              />
            </div>

            <h2 style={{ fontSize: '16px', fontWeight: '600', color: '#111827', marginTop: '24px' }}>Comments</h2>
            <div style={{ marginTop: '16px' }}>
              {comments.map((comment, index) => (
                <div key={index} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600', color: '#4338ca' }}>{comment.author.slice(0, 1)}</div>
                  <div>
                    <p style={{ margin: 0, fontSize: '14px' }}><strong>{comment.author}</strong> <span style={{ color: '#9ca3af', fontSize: '12px' }}>{comment.date}</span></p>
                    <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#4b5563' }}>{comment.text}</p>
                  </div>
                </div>
              ))}
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="@AI what should i consider when i integrate components together?"
                style={{ width: '100%', minHeight: '60px', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', marginTop: '8px', fontSize: '14px' }}
              />
              <button 
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                style={{
                  backgroundColor: newComment.trim() ? '#3b82f6' : '#9ca3af',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  marginTop: '12px',
                  cursor: newComment.trim() ? 'pointer' : 'not-allowed',
                  fontWeight: '500'
                }}
              >
                Add Comment
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div style={{ width: '250px', borderLeft: '1px solid #e5e7eb', padding: '100px 24px 32px 24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { label: 'AI Assistant', action: () => setActiveView('aiChat') },
              { label: 'Notes', action: () => setActiveView('notes') }
            ].map(({ label, action }) => (
              <button 
                key={label} 
                onClick={action}
                style={{
                  width: '100%',
                  padding: '10px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  fontWeight: '500',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
              >
                {label}
              </button>
            ))}
          </div>
          </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
