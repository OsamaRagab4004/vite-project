import React, { useState, useEffect } from 'react';

interface KnowledgeTag {
  id: string;
  text: string;
  color: string;
}

interface GoalDescriptionItem {
  id: string;
  text: string;
}

interface RoadmapGoal {
  id: string;
  title: string;
  description: GoalDescriptionItem[];
  knowledge: KnowledgeTag[];
  priority: 'Critical' | 'Urgent' | 'Flexible';
  level: 'Basics' | 'Intermediate' | 'Expert';
}

interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
}

const PlanRoadmapPage: React.FC = () => {
  const [goals, setGoals] = useState<RoadmapGoal[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showDesignRoadmap, setShowDesignRoadmap] = useState(false);
  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [roadmapConfig, setRoadmapConfig] = useState({
    startMonth: '',
    endMonth: ''
  });
  const [currentGoal, setCurrentGoal] = useState<RoadmapGoal>({
    id: '',
    title: '',
    description: [],
    knowledge: [],
    priority: 'Flexible',
    level: 'Basics'
  });
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: '1', text: 'Hello! How can I help you define this goal? What are you trying to achieve?', isUser: false }
  ]);
  const [chatInput, setChatInput] = useState('');

  const predefinedKnowledgeTags: KnowledgeTag[] = [
    { id: '1', text: 'Machine Learning Basics', color: '#3b82f6' },
    { id: '2', text: 'Marketing Automation', color: '#10b981' },
    { id: '3', text: 'Data Analytics', color: '#f59e0b' },
    { id: '4', text: 'Customer Segmentation', color: '#8b5cf6' },
    { id: '5', text: 'AI Content Generation', color: '#ef4444' },
    { id: '6', text: 'Predictive Analytics', color: '#06b6d4' },
    { id: '7', text: 'Chatbots & AI Assistants', color: '#84cc16' },
    { id: '8', text: 'Personalization Engines', color: '#f97316' },
    { id: '9', text: 'AI Ethics in Marketing', color: '#64748b' },
    { id: '10', text: 'Marketing Attribution', color: '#ec4899' },
    { id: '11', text: 'Natural Language Processing', color: '#14b8a6' },
    { id: '12', text: 'Computer Vision for Marketing', color: '#6366f1' },
    { id: '13', text: 'A/B Testing with AI', color: '#d97706' },
    { id: '14', text: 'Lead Scoring Models', color: '#059669' },
    { id: '15', text: 'Dynamic Pricing', color: '#dc2626' },
    { id: '16', text: 'Social Media AI Tools', color: '#7c3aed' },
    { id: '17', text: 'Email Marketing AI', color: '#0891b2' },
    { id: '18', text: 'SEO & AI Content', color: '#65a30d' },
    { id: '19', text: 'Marketing Mix Modeling', color: '#ea580c' },
    { id: '20', text: 'AI-Powered CRM', color: '#be123c' }
  ];

  const aiResponses = [
    "That's a great starting point. What's the first step you imagine taking?",
    "Interesting. How will you measure the success of this goal?",
    "Okay, breaking that down, what are the key skills or knowledge areas you'll need?",
    "I see. Could you elaborate on the 'why' behind this goal? What's the main motivation?",
    "Excellent. Let's think about potential challenges. What obstacles might you face?",
    "Understood. Who are the key stakeholders or collaborators for this goal?"
  ];

  // Predefined goals for AI marketing skill development
  const predefinedGoals: RoadmapGoal[] = [
    {
      id: 'goal-1',
      title: 'Master AI-Powered Customer Segmentation',
      description: [
        { id: 'desc-1-1', text: 'Learn machine learning techniques for advanced customer segmentation beyond traditional demographics' },
        { id: 'desc-1-2', text: 'Implement predictive models to identify high-value customer segments' },
        { id: 'desc-1-3', text: 'Create personalized marketing campaigns using AI-driven insights' }
      ],
      knowledge: [
        predefinedKnowledgeTags.find(tag => tag.text === 'Machine Learning Basics')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Customer Segmentation')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Data Analytics')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Predictive Analytics')!
      ],
      priority: 'Critical',
      level: 'Intermediate'
    },
    {
      id: 'goal-2',
      title: 'Build AI Content Generation Strategy',
      description: [
        { id: 'desc-2-1', text: 'Master AI tools for creating high-quality marketing content at scale' },
        { id: 'desc-2-2', text: 'Develop workflows for AI-assisted copywriting, design, and video creation' },
        { id: 'desc-2-3', text: 'Implement content personalization using AI-driven insights' }
      ],
      knowledge: [
        predefinedKnowledgeTags.find(tag => tag.text === 'AI Content Generation')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Natural Language Processing')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'SEO & AI Content')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Personalization Engines')!
      ],
      priority: 'Critical',
      level: 'Intermediate'
    },
    {
      id: 'goal-3',
      title: 'Implement Marketing Automation with AI',
      description: [
        { id: 'desc-3-1', text: 'Design intelligent marketing funnels that adapt based on user behavior' },
        { id: 'desc-3-2', text: 'Set up AI-powered lead scoring and nurturing systems' },
        { id: 'desc-3-3', text: 'Create automated campaigns with dynamic content optimization' }
      ],
      knowledge: [
        predefinedKnowledgeTags.find(tag => tag.text === 'Marketing Automation')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Lead Scoring Models')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'AI-Powered CRM')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Email Marketing AI')!
      ],
      priority: 'Urgent',
      level: 'Intermediate'
    },
    {
      id: 'goal-4',
      title: 'Master Predictive Marketing Analytics',
      description: [
        { id: 'desc-4-1', text: 'Build predictive models for customer lifetime value and churn prediction' },
        { id: 'desc-4-2', text: 'Implement advanced attribution models using machine learning' },
        { id: 'desc-4-3', text: 'Create data-driven marketing mix optimization strategies' }
      ],
      knowledge: [
        predefinedKnowledgeTags.find(tag => tag.text === 'Predictive Analytics')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Marketing Attribution')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Marketing Mix Modeling')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Data Analytics')!
      ],
      priority: 'Urgent',
      level: 'Expert'
    },
    {
      id: 'goal-5',
      title: 'Develop AI-Powered Customer Experience',
      description: [
        { id: 'desc-5-1', text: 'Implement intelligent chatbots and virtual assistants for customer service' },
        { id: 'desc-5-2', text: 'Create personalized customer journey experiences using AI' },
        { id: 'desc-5-3', text: 'Build real-time recommendation engines for enhanced user engagement' }
      ],
      knowledge: [
        predefinedKnowledgeTags.find(tag => tag.text === 'Chatbots & AI Assistants')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Personalization Engines')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Natural Language Processing')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'AI-Powered CRM')!
      ],
      priority: 'Urgent',
      level: 'Intermediate'
    },
    {
      id: 'goal-6',
      title: 'Master AI Ethics and Compliance in Marketing',
      description: [
        { id: 'desc-6-1', text: 'Understand ethical implications of AI in marketing and customer privacy' },
        { id: 'desc-6-2', text: 'Implement responsible AI practices in marketing campaigns' },
        { id: 'desc-6-3', text: 'Ensure compliance with data protection regulations in AI marketing' }
      ],
      knowledge: [
        predefinedKnowledgeTags.find(tag => tag.text === 'AI Ethics in Marketing')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Data Analytics')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Customer Segmentation')!
      ],
      priority: 'Critical',
      level: 'Basics'
    },
    {
      id: 'goal-7',
      title: 'Implement Advanced A/B Testing with AI',
      description: [
        { id: 'desc-7-1', text: 'Use machine learning to optimize A/B tests and multivariate experiments' },
        { id: 'desc-7-2', text: 'Implement dynamic pricing strategies based on AI insights' },
        { id: 'desc-7-3', text: 'Create adaptive experiments that learn and optimize in real-time' }
      ],
      knowledge: [
        predefinedKnowledgeTags.find(tag => tag.text === 'A/B Testing with AI')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Dynamic Pricing')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Machine Learning Basics')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Data Analytics')!
      ],
      priority: 'Urgent',
      level: 'Expert'
    },
    {
      id: 'goal-8',
      title: 'Master Social Media AI and Visual Marketing',
      description: [
        { id: 'desc-8-1', text: 'Implement AI-powered social media management and content scheduling' },
        { id: 'desc-8-2', text: 'Use computer vision for automated image and video marketing optimization' },
        { id: 'desc-8-3', text: 'Create intelligent social listening and sentiment analysis systems' }
      ],
      knowledge: [
        predefinedKnowledgeTags.find(tag => tag.text === 'Social Media AI Tools')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Computer Vision for Marketing')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'AI Content Generation')!,
        predefinedKnowledgeTags.find(tag => tag.text === 'Natural Language Processing')!
      ],
      priority: 'Flexible',
      level: 'Intermediate'
    }
  ];

  // Initialize goals with predefined AI marketing goals
  useEffect(() => {
    setGoals(predefinedGoals);
  }, []);

  const handleSendChatMessage = () => {
    if (!chatInput.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: chatInput.trim(),
      isUser: true
    };

    const newMessages = [...chatMessages, userMessage];
    setChatMessages(newMessages);
    setChatInput('');

    // Simulate AI response
    setTimeout(() => {
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        text: randomResponse,
        isUser: false
      };
      setChatMessages(prev => [...prev, aiMessage]);
    }, 1200);
  };

  const addKnowledgeTag = (tag: KnowledgeTag) => {
    if (!currentGoal.knowledge.find(k => k.id === tag.id)) {
      setCurrentGoal(prev => ({
        ...prev,
        knowledge: [...prev.knowledge, tag]
      }));
    }
  };

  const removeKnowledgeTag = (tagId: string) => {
    setCurrentGoal(prev => ({
      ...prev,
      knowledge: prev.knowledge.filter(k => k.id !== tagId)
    }));
  };

  const addCustomKnowledgeTag = (text: string) => {
    if (text.trim()) {
      const newTag: KnowledgeTag = {
        id: Date.now().toString(),
        text: text.trim(),
        color: '#6b7280'
      };
      addKnowledgeTag(newTag);
    }
  };

  const handleSubmit = () => {
    if (currentGoal.title.trim()) {
      const descriptionFromChat: GoalDescriptionItem[] = chatMessages
        .filter(msg => msg.isUser) // Optionally, save only user messages or format them
        .map(msg => ({
          id: msg.id,
          text: msg.text
        }));

      const newGoal: RoadmapGoal = {
        ...currentGoal,
        id: Date.now().toString(),
        description: descriptionFromChat.length > 0 ? descriptionFromChat : [{ id: 'initial', text: 'Goal defined with AI.' }]
      };
      
      setGoals(prev => [...prev, newGoal]);
      
      // Reset current goal
      setCurrentGoal({
        id: '',
        title: '',
        description: [],
        knowledge: [],
        priority: 'Flexible',
        level: 'Basics'
      });

      // Reset chat
      setChatMessages([
        { id: '1', text: 'Hello! How can I help you define this goal? What are you trying to achieve?', isUser: false }
      ]);
      setChatInput('');

      setShowForm(false);
    }
  };

  const handleCancel = () => {
    setCurrentGoal({
      id: '',
      title: '',
      description: [],
      knowledge: [],
      priority: 'Flexible',
      level: 'Basics'
    });
    setChatMessages([
      { id: '1', text: 'Hello! How can I help you define this goal? What are you trying to achieve?', isUser: false }
    ]);
    setChatInput('');
    setShowForm(false);
  };

  const deleteGoal = (goalId: string) => {
    if (confirm('Are you sure you want to delete this goal?')) {
      setGoals(prev => prev.filter(goal => goal.id !== goalId));
    }
  };

  const handleDesignRoadmap = () => {
    setShowDesignRoadmap(true);
  };

  const handleRoadmapSubmit = async () => {
    if (roadmapConfig.startMonth && roadmapConfig.endMonth) {
      setShowDesignRoadmap(false);
      setIsGeneratingRoadmap(true);
      
      // Simulate API call with 2 second delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setIsGeneratingRoadmap(false);
      setShowSuccessPopup(true);
      
      // Auto-hide success popup after 3 seconds
      setTimeout(() => {
        setShowSuccessPopup(false);
      }, 3000);
    } else {
      alert('Please fill in all required fields.');
    }
  };

  const handleRoadmapCancel = () => {
    setRoadmapConfig({
      startMonth: '',
      endMonth: ''
    });
    setShowDesignRoadmap(false);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return '#dc2626';
      case 'Urgent': return '#f59e0b';
      case 'Flexible': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Basics': return '#10b981';
      case 'Intermediate': return '#3b82f6';
      case 'Expert': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ 
      padding: '24px', 
      height: '100vh', 
      overflowY: 'auto',
      backgroundColor: '#f8fafc'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: '700', 
          color: '#1e293b',
          marginBottom: '8px'
        }}>
          Roadmap Planning
        </h1>
        <p style={{ 
          fontSize: '16px', 
          color: '#64748b',
          marginBottom: '24px'
        }}>
          Create and manage your learning and project roadmaps with structured goals.
        </p>
        
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <button
            onClick={() => setShowForm(true)}
            style={{
              padding: '12px 24px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <span>+</span>
            Create New Goal
          </button>
          
          {goals.length > 0 && (
            <button
              onClick={handleDesignRoadmap}
              style={{
                padding: '12px 24px',
                backgroundColor: '#8b5cf6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>🗺️</span>
              Design Roadmap ({goals.length})
            </button>
          )}
        </div>
      </div>

      {/* Goals Grid */}
      {goals.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '24px',
          marginBottom: '32px'
        }}>
          {goals.map((goal) => (
            <div
              key={goal.id}
              style={{
                backgroundColor: 'white',
                padding: '24px',
                borderRadius: '12px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                border: '1px solid #e2e8f0'
              }}
            >
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'flex-start',
                marginBottom: '12px'
              }}>
                <h3 style={{ 
                  fontSize: '18px', 
                  fontWeight: '600', 
                  color: '#1e293b',
                  margin: 0,
                  flex: 1
                }}>
                  {goal.title}
                </h3>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#94a3b8',
                    cursor: 'pointer',
                    fontSize: '16px',
                    padding: '4px',
                    borderRadius: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginLeft: '8px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#ef4444';
                    e.currentTarget.style.backgroundColor = '#fef2f2';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#94a3b8';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                  title="Delete goal"
                >
                  ✕
                </button>
              </div>
              
              <div style={{ marginBottom: '16px' }}>
                {goal.description.map((item) => (
                  <div key={item.id} style={{
                    fontSize: '14px',
                    color: '#475569',
                    marginBottom: '4px',
                    paddingLeft: '12px',
                    position: 'relative'
                  }}>
                    <span style={{
                      position: 'absolute',
                      left: '0',
                      color: '#94a3b8'
                    }}>•</span>
                    {item.text}
                  </div>
                ))}
              </div>

              {goal.knowledge.length > 0 && (
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {goal.knowledge.map((tag) => (
                      <span
                        key={tag.id}
                        style={{
                          padding: '4px 8px',
                          backgroundColor: tag.color,
                          color: 'white',
                          fontSize: '12px',
                          borderRadius: '16px',
                          fontWeight: '500'
                        }}
                      >
                        {tag.text}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{
                  padding: '6px 12px',
                  backgroundColor: getPriorityColor(goal.priority),
                  color: 'white',
                  fontSize: '12px',
                  borderRadius: '6px',
                  fontWeight: '500'
                }}>
                  {goal.priority}
                </div>
                <div style={{
                  padding: '6px 12px',
                  backgroundColor: getLevelColor(goal.level),
                  color: 'white',
                  fontSize: '12px',
                  borderRadius: '6px',
                  fontWeight: '500'
                }}>
                  {goal.level}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Goal Form Modal */}
      {showForm && (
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
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '32px',
            width: '100%',
            maxWidth: '600px',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: '600', 
              color: '#1e293b',
              marginBottom: '24px'
            }}>
              Create New Goal
            </h2>

            {/* Goal Title */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '16px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '8px'
              }}>
                Goal Title
              </label>
              <input
                type="text"
                value={currentGoal.title}
                onChange={(e) => setCurrentGoal(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g. Launch new marketing campaign"
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px',
                  outline: 'none'
                }}
              />
            </div>

            {/* Chat with AI for Goal Description */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '16px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '12px'
              }}>
                Define Goal with AI
              </label>
              <div style={{
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                height: '300px',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: '#f9fafb'
              }}>
                <div style={{
                  flex: 1,
                  padding: '12px',
                  overflowY: 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}>
                  {chatMessages.map(msg => (
                    <div 
                      key={msg.id}
                      style={{ 
                        alignSelf: msg.isUser ? 'flex-end' : 'flex-start', 
                        backgroundColor: msg.isUser ? '#3b82f6' : '#e5e7eb', 
                        color: msg.isUser ? 'white' : '#1f2937',
                        padding: '8px 12px', 
                        borderRadius: '12px', 
                        maxWidth: '80%' 
                      }}
                    >
                      <p style={{ margin: 0, fontSize: '14px' }}>{msg.text}</p>
                    </div>
                  ))}
                </div>
                <div style={{
                  borderTop: '1px solid #d1d5db',
                  padding: '8px',
                  display: 'flex',
                  gap: '8px',
                  backgroundColor: 'white'
                }}>
                  <input
                    type="text"
                    placeholder="Chat with AI..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendChatMessage()}
                    style={{
                      flex: 1,
                      padding: '10px',
                      border: '1px solid #d1d5db',
                      borderRadius: '6px',
                      fontSize: '14px',
                      outline: 'none'
                    }}
                  />
                  <button 
                    onClick={handleSendChatMessage}
                    style={{
                      padding: '0 16px',
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>

            {/* Current Knowledge */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '16px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '8px'
              }}>
                Your Current Knowledge
              </label>
              
           
              {currentGoal.knowledge.length > 0 && (
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {currentGoal.knowledge.map((tag) => (
                      <span
                        key={tag.id}
                        style={{
                          padding: '4px 8px',
                          backgroundColor: tag.color,
                          color: 'white',
                          fontSize: '12px',
                          borderRadius: '16px',
                          fontWeight: '500',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        {tag.text}
                        <button
                          onClick={() => removeKnowledgeTag(tag.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: 'white',
                            cursor: 'pointer',
                            fontSize: '10px',
                            padding: '0'
                          }}
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <input
                type="text"
                placeholder="Add a new knowledge tag..."
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  outline: 'none'
                }}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addCustomKnowledgeTag((e.target as HTMLInputElement).value);
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
              />
            </div>

            {/* Priority */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '16px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '8px'
              }}>
                Priority
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {['Critical', 'Urgent', 'Flexible'].map((priority) => (
                  <button
                    key={priority}
                    onClick={() => setCurrentGoal(prev => ({ ...prev, priority: priority as any }))}
                    style={{
                      padding: '16px',
                      backgroundColor: currentGoal.priority === priority ? getPriorityColor(priority) : '#f8fafc',
                      color: currentGoal.priority === priority ? 'white' : '#374151',
                      border: `2px solid ${currentGoal.priority === priority ? getPriorityColor(priority) : '#e2e8f0'}`,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '500',
                      textAlign: 'center',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px'
                    }}
                  >
                    <div style={{ fontWeight: '600' }}>{priority}</div>
                    <div style={{ fontSize: '12px', opacity: 0.8 }}>
                      {priority === 'Critical' && 'Immediate attention required, blocks other progress.'}
                      {priority === 'Urgent' && 'Needs to be done soon, important for next steps.'}
                      {priority === 'Flexible' && 'Can be done anytime, lower impact on timeline.'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Level of Depth */}
            <div style={{ marginBottom: '32px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '16px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '8px'
              }}>
                Level of Depth You want to Achieve
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {['Basics', 'Intermediate', 'Expert'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setCurrentGoal(prev => ({ ...prev, level: level as any }))}
                    style={{
                      padding: '12px',
                      backgroundColor: currentGoal.level === level ? getLevelColor(level) : '#f8fafc',
                      color: currentGoal.level === level ? 'white' : '#374151',
                      border: `2px solid ${currentGoal.level === level ? getLevelColor(level) : '#e2e8f0'}`,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '14px',
                      fontWeight: '500',
                      textAlign: 'center'
                    }}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={handleCancel}
                style={{
                  padding: '12px 24px',
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
              >
                Create Goal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Design Roadmap Modal */}
      {showDesignRoadmap && (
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
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '32px',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <h2 style={{ 
              fontSize: '24px', 
              fontWeight: '600', 
              color: '#1e293b',
              marginBottom: '8px'
            }}>
              Design Roadmap
            </h2>
            
            <p style={{ 
              fontSize: '14px', 
              color: '#64748b',
              marginBottom: '24px'
            }}>
              Configure your roadmap timeline to organize {goals.length} goal{goals.length > 1 ? 's' : ''} effectively.
            </p>

            {/* Start Month */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '16px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '8px'
              }}>
                Start Month *
              </label>
              <select
                value={roadmapConfig.startMonth}
                onChange={(e) => setRoadmapConfig(prev => ({ ...prev, startMonth: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px',
                  outline: 'none',
                  backgroundColor: 'white'
                }}
              >
                <option value="">Select start month</option>
                <option value="2025-01">January 2025</option>
                <option value="2025-02">February 2025</option>
                <option value="2025-03">March 2025</option>
                <option value="2025-04">April 2025</option>
                <option value="2025-05">May 2025</option>
                <option value="2025-06">June 2025</option>
                <option value="2025-07">July 2025</option>
                <option value="2025-08">August 2025</option>
                <option value="2025-09">September 2025</option>
                <option value="2025-10">October 2025</option>
                <option value="2025-11">November 2025</option>
                <option value="2025-12">December 2025</option>
                <option value="2026-01">January 2026</option>
                <option value="2026-02">February 2026</option>
                <option value="2026-03">March 2026</option>
                <option value="2026-04">April 2026</option>
                <option value="2026-05">May 2026</option>
                <option value="2026-06">June 2026</option>
                <option value="2026-07">July 2026</option>
                <option value="2026-08">August 2026</option>
                <option value="2026-09">September 2026</option>
                <option value="2026-10">October 2026</option>
                <option value="2026-11">November 2026</option>
                <option value="2026-12">December 2026</option>
              </select>
              <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                When do you want to start working on this roadmap?
              </p>
            </div>

            {/* End Month */}
            <div style={{ marginBottom: '32px' }}>
              <label style={{ 
                display: 'block', 
                fontSize: '16px', 
                fontWeight: '500', 
                color: '#374151',
                marginBottom: '8px'
              }}>
                End Month *
              </label>
              <select
                value={roadmapConfig.endMonth}
                onChange={(e) => setRoadmapConfig(prev => ({ ...prev, endMonth: e.target.value }))}
                style={{
                  width: '100%',
                  padding: '12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '16px',
                  outline: 'none',
                  backgroundColor: 'white'
                }}
              >
                <option value="">Select end month</option>
                <option value="2025-01">January 2025</option>
                <option value="2025-02">February 2025</option>
                <option value="2025-03">March 2025</option>
                <option value="2025-04">April 2025</option>
                <option value="2025-05">May 2025</option>
                <option value="2025-06">June 2025</option>
                <option value="2025-07">July 2025</option>
                <option value="2025-08">August 2025</option>
                <option value="2025-09">September 2025</option>
                <option value="2025-10">October 2025</option>
                <option value="2025-11">November 2025</option>
                <option value="2025-12">December 2025</option>
                <option value="2026-01">January 2026</option>
                <option value="2026-02">February 2026</option>
                <option value="2026-03">March 2026</option>
                <option value="2026-04">April 2026</option>
                <option value="2026-05">May 2026</option>
                <option value="2026-06">June 2026</option>
                <option value="2026-07">July 2026</option>
                <option value="2026-08">August 2026</option>
                <option value="2026-09">September 2026</option>
                <option value="2026-10">October 2026</option>
                <option value="2026-11">November 2026</option>
                <option value="2026-12">December 2026</option>
              </select>
              <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                When do you plan to finish this roadmap?
              </p>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button
                onClick={handleRoadmapCancel}
                style={{
                  padding: '12px 24px',
                  backgroundColor: 'transparent',
                  color: '#6b7280',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleRoadmapSubmit}
                disabled={isGeneratingRoadmap}
                style={{
                  padding: '12px 24px',
                  backgroundColor: '#8b5cf6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: isGeneratingRoadmap ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: '500',
                  opacity: isGeneratingRoadmap ? 0.5 : 1
                }}
              >
                Generate Roadmap
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading Popup */}
      {isGeneratingRoadmap && (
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
          zIndex: 1100,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '32px',
            maxWidth: '400px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}>
              <span className="material-icons-outlined" style={{
                fontSize: '64px',
                color: '#8b5cf6',
                animation: 'spin 1s linear infinite'
              }}>
                refresh
              </span>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#1e293b',
                margin: 0
              }}>
                Generating Roadmap
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#64748b',
                margin: 0
              }}>
                Please wait while we create your roadmap with tasks and milestones...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Success Popup */}
      {showSuccessPopup && (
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
          zIndex: 1100,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '12px',
            padding: '32px',
            maxWidth: '400px',
            width: '100%',
            textAlign: 'center',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#dcfce7',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span className="material-icons-outlined" style={{
                  fontSize: '40px',
                  color: '#10b981'
                }}>
                  check_circle
                </span>
              </div>
              <h3 style={{
                fontSize: '20px',
                fontWeight: '600',
                color: '#1e293b',
                margin: 0
              }}>
                Success!
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#64748b',
                margin: 0
              }}>
                Roadmap with tasks and milestones created successfully
              </p>
              <button
                onClick={() => setShowSuccessPopup(false)}
                style={{
                  marginTop: '8px',
                  padding: '10px 24px',
                  backgroundColor: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500'
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {goals.length === 0 && !showForm && (
        <div style={{
          textAlign: 'center',
          padding: '64px 24px',
          color: '#64748b'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#334155' }}>
            No roadmap goals yet
          </h3>
          <p style={{ marginBottom: '24px' }}>
            Create your first goal to start building your learning and project roadmap.
          </p>
          <button
            onClick={() => setShowForm(true)}
            style={{
              padding: '12px 24px',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '500',
              cursor: 'pointer'
            }}
          >
            Create Your First Goal
          </button>
        </div>
      )}
    </div>
  );
};

export default PlanRoadmapPage;