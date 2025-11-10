import React, { useState, useEffect, useRef } from 'react';

interface Thread {
  id: string;
  name: string;
  time: string;
  isActive?: boolean;
  category: string;
}

interface ChatMessage {
  id: string;
  question: string;
  answer: string;
  askedBy: string;
  time: string;
  avatar: string;
  isExpanded?: boolean;
  attachments?: { name: string; size: number; type: string }[];
  tags?: string[];
}

interface ThreadData {
  [threadId: string]: ChatMessage[];
}

interface PromptItem {
  id: string;
  title: string;
  content: string;
  isShared?: boolean;
  sharedBy?: {
    name: string;
    avatar: string;
  };
}

const ChatWorkspaces: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [customPrompt, setCustomPrompt] = useState('');
  const [showPromptSection, setShowPromptSection] = useState(false);
  const [selectedModel, setSelectedModel] = useState('ChatGPT 4o');
  const [showModelDropdown, setShowModelDropdown] = useState(false);
  const [showSettingsDropdown, setShowSettingsDropdown] = useState(false);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [newThreadName, setNewThreadName] = useState('');
  const [showNewWorkspaceInput, setShowNewWorkspaceInput] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState('');
  const [workspaces, setWorkspaces] = useState<string[]>(['marketing', 'brand-strategy', 'automation', 'analytics']);
  const [showPromptSettings, setShowPromptSettings] = useState(false);
  const [activePromptTab, setActivePromptTab] = useState<'all' | 'shared'>('all');
  const [showVoiceInterface, setShowVoiceInterface] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [showSharePopup, setShowSharePopup] = useState<string | null>(null);
  const [shareLink, setShareLink] = useState('');
  const modelDropdownRef = useRef<HTMLDivElement>(null);
  const promptSettingsRef = useRef<HTMLDivElement>(null);
  const settingsDropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recognitionRef = useRef<any>(null);
  const sharePopupRef = useRef<HTMLDivElement>(null);

  const searchTools = [
    { id: 'files-search', name: 'Search in My Files', icon: 'folder_open', description: 'Search through your personal files and documents' },
    { id: 'video-search', name: 'Search Videos', icon: 'play_circle', description: 'Find relevant videos' },
    { id: 'academic-search', name: 'Search Scientific Articles', icon: 'school', description: 'Search academic papers and research' },
    { id: 'market-research', name: 'Market Research', icon: 'analytics', description: 'Research market trends and customer insights' }
  ];

  const promptLibrary: PromptItem[] = [
    {
      id: '1',
      title: 'Code Review Assistant',
      content: 'You are a senior software engineer conducting a code review. Please analyze the code for best practices, potential bugs, performance issues, and suggest improvements.'
    },
    {
      id: '2',
      title: 'Technical Documentation Writer',
      content: 'Help me write clear and comprehensive technical documentation. Focus on making complex concepts accessible to developers of varying skill levels.'
    },
    {
      id: '3',
      title: 'Project Planning Helper',
      content: 'Act as a project manager and help break down this project into manageable tasks, estimate timelines, and identify potential risks and dependencies.',
      isShared: true,
      sharedBy: { name: 'Sarah Chen', avatar: '👩‍💼' }
    },
    {
      id: '4',
      title: 'Bug Debugging Expert',
      content: 'You are an expert debugger. Help me systematically identify and fix bugs by asking the right questions and suggesting debugging strategies.',
      isShared: true,
      sharedBy: { name: 'Mike Johnson', avatar: '👨‍💻' }
    },
    {
      id: '5',
      title: 'Architecture Design Consultant',
      content: 'Act as a software architect and help design scalable, maintainable system architecture. Consider performance, security, and future growth requirements.'
    },
    {
      id: '6',
      title: 'API Design Specialist',
      content: 'Help design RESTful APIs that are intuitive, well-documented, and follow industry best practices. Focus on clear naming conventions and proper HTTP methods.',
      isShared: true,
      sharedBy: { name: 'Alex Rodriguez', avatar: '👨‍🔬' }
    },
    
    // Marketing-focused prompts
    {
      id: '7',
      title: 'Brand Positioning Expert',
      content: 'You are a strategic brand consultant. Help me develop compelling brand positioning, analyze competitors, and create differentiated value propositions that resonate with target customers.',
      isShared: true,
      sharedBy: { name: 'Brand Team', avatar: '🎯' }
    },
    {
      id: '8',
      title: 'Marketing Automation Strategist',
      content: 'Act as a marketing automation expert. Help me design efficient workflows, select the right AI tools, and optimize customer journeys for maximum engagement and conversion.',
      isShared: true,
      sharedBy: { name: 'MarTech Team', avatar: '🤖' }
    },
    {
      id: '9',
      title: 'Customer Segmentation Analyst',
      content: 'You are a data-driven marketing analyst specializing in customer segmentation. Help me identify meaningful customer segments, analyze behavioral patterns, and create personalized marketing strategies.'
    },
    {
      id: '10',
      title: 'Content Marketing Strategist',
      content: 'Act as an experienced content marketing strategist. Help me develop content pillars, create editorial calendars, and design content that drives engagement and conversions across all marketing channels.'
    },
    {
      id: '11',
      title: 'Competitive Intelligence Researcher',
      content: 'You are a market research expert. Help me analyze competitors, identify market opportunities, track industry trends, and develop competitive strategies based on data-driven insights.',
      isShared: true,
      sharedBy: { name: 'Research Team', avatar: '🔍' }
    },
    {
      id: '12',
      title: 'Marketing Performance Optimizer',
      content: 'Act as a marketing analytics expert focused on performance optimization. Help me set up tracking systems, analyze campaign performance, and provide actionable insights for improving ROI.',
      isShared: true,
      sharedBy: { name: 'Analytics Team', avatar: '📊' }
    }
  ];

  const aiModels = {
    'Flowna': [
      'Flowna Fast',
      'Flowna Reasoner',
      'Flowna Simplify',
      'Flowna Assistant',
    ],
    'ChatGPT': [
      'ChatGPT 4o',
      'ChatGPT 4o-mini',
      'ChatGPT 4',
      'ChatGPT 4 Turbo',
      'ChatGPT 3.5 Turbo'
    ],
    'Gemini': [
      'Gemini 1.5 Pro',
      'Gemini 1.5 Flash',
      'Gemini 1.0 Pro',
      'Gemini 1.0 Ultra'
    ],
    'Other Models': [
      'Claude 3.5 Sonnet',
      'Claude 3 Haiku',
      'Claude 3 Opus',
      'GPT-4 Vision',
      'Llama 3.1 405B',
      'Llama 3.1 70B',
      'Llama 3.1 8B',
      'Mistral Large 2',
      'Mistral 7B',
      'PaLM 2',
      'Cohere Command R+'
    ]
  };

  const [threads, setThreads] = useState<Thread[]>([
    // Marketing Strategy Threads
    { id: 'competitor-analysis', name: 'competitor-analysis', time: '1h ago', isActive: true, category: 'marketing' },
    { id: 'market-research', name: 'market-research', time: '2h ago', category: 'marketing' },
    { id: 'campaign-planning', name: 'campaign-planning', time: '4h ago', category: 'marketing' },
    { id: 'content-strategy', name: 'content-strategy', time: '6h ago', category: 'marketing' },
    { id: 'customer-personas', name: 'customer-personas', time: '1d ago', category: 'marketing' },
    
    // Brand Strategy Threads  
    { id: 'brand-positioning', name: 'brand-positioning', time: '30m ago', category: 'brand-strategy' },
    { id: 'value-proposition', name: 'value-proposition', time: '1h ago', category: 'brand-strategy' },
    { id: 'messaging-framework', name: 'messaging-framework', time: '3h ago', category: 'brand-strategy' },
    { id: 'brand-guidelines', name: 'brand-guidelines', time: '5h ago', category: 'brand-strategy' },
    { id: 'brand-voice-tone', name: 'brand-voice-tone', time: '1d ago', category: 'brand-strategy' },
    
    // Marketing Automation Threads
    { id: 'ai-tool-selection', name: 'ai-tool-selection', time: '45m ago', category: 'automation' },
    { id: 'email-workflows', name: 'email-workflows', time: '2h ago', category: 'automation' },
    { id: 'social-media-ai', name: 'social-media-ai', time: '4h ago', category: 'automation' },
    { id: 'chatbot-setup', name: 'chatbot-setup', time: '6h ago', category: 'automation' },
    { id: 'workflow-optimization', name: 'workflow-optimization', time: '1d ago', category: 'automation' },
    
    // Analytics & Insights Threads
    { id: 'customer-segmentation', name: 'customer-segmentation', time: '1h ago', category: 'analytics' },
    { id: 'data-collection', name: 'data-collection', time: '3h ago', category: 'analytics' },
    { id: 'insights-dashboard', name: 'insights-dashboard', time: '5h ago', category: 'analytics' },
    { id: 'performance-metrics', name: 'performance-metrics', time: '8h ago', category: 'analytics' },
    { id: 'ai-model-training', name: 'ai-model-training', time: '1d ago', category: 'analytics' }
  ]);

  const [expandedSections, setExpandedSections] = useState<{ [key: string]: boolean }>({
    marketing: true,
    'brand-strategy': false,
    automation: false,
    analytics: false
  });

  const [threadMessages] = useState<ThreadData>({
    // Marketing Strategy Messages
    'competitor-analysis': [
      {
        id: '5',
        question: 'Which competitors should we analyze for market positioning?',
        answer: 'Focus on direct competitors like HubSpot, Mailchimp, and Salesforce for automation tools. Also analyze indirect competitors in the AI space like Jasper and Copy.ai for content creation. Look at their pricing strategies, feature sets, and customer acquisition methods.',
        askedBy: 'Marketing Team',
        time: '1 hour ago',
        avatar: '📊',
        isExpanded: false,
        tags: ['competitor-analysis', 'positioning', 'market-research', 'strategy']
      },
      {
        id: '6',
        question: 'How do we analyze competitor pricing strategies effectively?',
        answer: 'Create a competitive matrix comparing features, pricing tiers, and value propositions. Use tools like SimilarWeb for traffic analysis and SEMrush for keyword strategies. Monitor their content marketing and social media engagement rates.',
        askedBy: 'Research Analyst',
        time: '45 minutes ago',
        avatar: '🔍',
        isExpanded: false,
        tags: ['pricing', 'competitive-analysis', 'market-research', 'tools']
      }
    ],
    'market-research': [
      {
        id: '7',
        question: 'What are the key market trends in AI-powered marketing?',
        answer: 'Major trends include hyper-personalization through AI, conversational marketing via chatbots, predictive analytics for customer behavior, and automated content generation. The market is shifting towards integrated platforms that combine multiple AI capabilities.',
        askedBy: 'Market Researcher',
        time: '2 hours ago',
        avatar: '📈',
        isExpanded: false,
        tags: ['market-trends', 'ai-marketing', 'personalization', 'automation']
      }
    ],
    'campaign-planning': [
      {
        id: '8',
        question: 'How should we structure our Q1 marketing campaign?',
        answer: 'Start with awareness campaigns focusing on thought leadership content. Follow with consideration-stage campaigns highlighting AI capabilities and ROI. Include retargeting campaigns for conversion optimization. Budget allocation: 40% awareness, 35% consideration, 25% conversion.',
        askedBy: 'Campaign Manager',
        time: '4 hours ago',
        avatar: '🎯',
        isExpanded: false,
        tags: ['campaign-planning', 'Q1', 'marketing-funnel', 'budget']
      }
    ],
    'content-strategy': [
      {
        id: '9',
        question: 'What content pillars should we focus on for marketing automation?',
        answer: 'Focus on four pillars: 1) AI Innovation & Trends, 2) Automation Best Practices, 3) Customer Success Stories, 4) Industry Insights & Data. Create educational content that positions us as thought leaders while demonstrating practical value.',
        askedBy: 'Content Strategist',
        time: '6 hours ago',
        avatar: '✍️',
        isExpanded: false,
        tags: ['content-strategy', 'pillars', 'thought-leadership', 'automation']
      }
    ],
    'customer-personas': [
      {
        id: '10',
        question: 'What are our primary customer personas for AI marketing tools?',
        answer: 'Primary personas: 1) Marketing Managers at mid-market companies (200-1000 employees), 2) Growth Marketers at startups, 3) Digital Marketing Directors at enterprises. Focus on pain points: time constraints, ROI measurement challenges, and skill gaps in AI adoption.',
        askedBy: 'UX Researcher',
        time: '1 day ago',
        avatar: '👥',
        isExpanded: false,
        tags: ['personas', 'customer-research', 'target-market', 'pain-points']
      }
    ],

    // Brand Strategy Messages
    'brand-positioning': [
      {
        id: '11',
        question: 'How should we position ourselves in the crowded AI marketing space?',
        answer: 'Position as the "AI-First Marketing Intelligence Platform" that combines automation with actionable insights. Emphasize our unique approach of making AI accessible to marketers without technical expertise, while delivering enterprise-grade results.',
        askedBy: 'Brand Manager',
        time: '30 minutes ago',
        avatar: '🎨',
        isExpanded: false,
        tags: ['positioning', 'brand-strategy', 'differentiation', 'ai-marketing']
      }
    ],
    'value-proposition': [
      {
        id: '12',
        question: 'What makes our value proposition unique compared to competitors?',
        answer: 'Our unique value: "Turn marketing complexity into competitive advantage with AI that learns your business." We combine predictive analytics, automated personalization, and real-time optimization in one platform, reducing time-to-value from months to weeks.',
        askedBy: 'Product Marketing',
        time: '1 hour ago',
        avatar: '💎',
        isExpanded: false,
        tags: ['value-proposition', 'differentiation', 'competitive-advantage', 'ai']
      }
    ],
    'messaging-framework': [
      {
        id: '13',
        question: 'How do we create consistent messaging across all marketing channels?',
        answer: 'Develop a three-tier messaging hierarchy: 1) Core Promise (AI-powered growth), 2) Proof Points (specific features/benefits), 3) Personality (approachable expertise). Create message maps for each customer segment and touchpoint to ensure consistency.',
        askedBy: 'Communications Lead',
        time: '3 hours ago',
        avatar: '💬',
        isExpanded: false,
        tags: ['messaging', 'framework', 'consistency', 'communication']
      }
    ],
    'brand-guidelines': [
      {
        id: '14',
        question: 'What should be included in our brand guidelines document?',
        answer: 'Include: Brand story and values, logo usage and variations, color palette with hex codes, typography hierarchy, photography style, tone of voice guidelines, and application examples. Make it actionable with do\'s and don\'ts for each element.',
        askedBy: 'Design Lead',
        time: '5 hours ago',
        avatar: '📋',
        isExpanded: false,
        tags: ['brand-guidelines', 'documentation', 'visual-identity', 'standards']
      }
    ],
    'brand-voice-tone': [
      {
        id: '15',
        question: 'How should our brand voice reflect our AI expertise while staying approachable?',
        answer: 'Adopt an "Informed Optimist" voice: knowledgeable yet accessible, confident but not arrogant. Use clear, jargon-free language. Tone variations: Educational (how-to content), Inspiring (vision content), Supportive (customer success), Professional (enterprise sales).',
        askedBy: 'Brand Strategist',
        time: '1 day ago',
        avatar: '🎭',
        isExpanded: false,
        tags: ['brand-voice', 'tone', 'communication', 'accessibility']
      }
    ],

    // Marketing Automation Messages
    'ai-tool-selection': [
      {
        id: '16',
        question: 'What criteria should guide our AI marketing tool selection?',
        answer: 'Evaluate tools on: 1) Integration capabilities with existing stack, 2) Scalability and performance, 3) Learning curve and adoption time, 4) ROI potential and cost structure, 5) Data privacy and security features. Prioritize tools that enhance human creativity rather than replace it.',
        askedBy: 'MarTech Specialist',
        time: '45 minutes ago',
        avatar: '🤖',
        isExpanded: false,
        tags: ['ai-tools', 'selection-criteria', 'martech', 'evaluation']
      }
    ],
    'email-workflows': [
      {
        id: '17',
        question: 'How do we design effective AI-powered email automation workflows?',
        answer: 'Start with behavioral triggers (website visits, download actions). Use AI for send-time optimization, subject line testing, and content personalization. Create workflows for: welcome series, nurture campaigns, re-engagement, and customer onboarding. Monitor engagement metrics for continuous optimization.',
        askedBy: 'Email Marketing Manager',
        time: '2 hours ago',
        avatar: '📧',
        isExpanded: false,
        tags: ['email-automation', 'workflows', 'personalization', 'ai-optimization']
      }
    ],
    'social-media-ai': [
      {
        id: '18',
        question: 'What AI tools can enhance our social media marketing efficiency?',
        answer: 'Implement: Content generation AI for post variations, optimal posting time algorithms, hashtag optimization tools, sentiment analysis for community management, and automated A/B testing for creative assets. Focus on maintaining authentic brand voice while scaling content production.',
        askedBy: 'Social Media Manager',
        time: '4 hours ago',
        avatar: '📱',
        isExpanded: false,
        tags: ['social-media', 'ai-tools', 'content-generation', 'optimization']
      }
    ],
    'chatbot-setup': [
      {
        id: '19',
        question: 'How should we implement AI chatbots for lead generation and support?',
        answer: 'Design conversational flows for: lead qualification, product demos booking, FAQ handling, and support ticket routing. Use NLP for intent recognition and maintain escalation paths to human agents. Start with high-frequency use cases and expand based on user feedback.',
        askedBy: 'Conversion Specialist',
        time: '6 hours ago',
        avatar: '💬',
        isExpanded: false,
        tags: ['chatbot', 'lead-generation', 'customer-support', 'nlp']
      }
    ],
    'workflow-optimization': [
      {
        id: '20',
        question: 'How do we optimize our marketing automation workflows for better performance?',
        answer: 'Analyze workflow performance metrics: conversion rates, engagement drops, and completion rates. Use AI to identify bottlenecks and suggest improvements. Implement dynamic content based on user behavior and preferences. Regular A/B testing of workflow variations is essential.',
        askedBy: 'Marketing Operations',
        time: '1 day ago',
        avatar: '⚙️',
        isExpanded: false,
        tags: ['workflow-optimization', 'performance', 'automation', 'analytics']
      }
    ],

    // Analytics & Insights Messages
    'customer-segmentation': [
      {
        id: '21',
        question: 'What are the best practices for AI-powered customer segmentation?',
        answer: 'Use behavioral data (purchase history, engagement patterns), demographic data, and predictive modeling. Create dynamic segments that update in real-time. Key segments: high-value customers, at-risk customers, growth potential, and product affinity groups. Validate segments with business outcomes.',
        askedBy: 'Data Analyst',
        time: '1 hour ago',
        avatar: '📊',
        isExpanded: false,
        tags: ['customer-segmentation', 'ai-modeling', 'behavioral-data', 'analytics']
      }
    ],
    'data-collection': [
      {
        id: '22',
        question: 'How should we structure our customer data collection for AI analysis?',
        answer: 'Implement a unified data layer capturing: website interactions, email engagement, social media activity, and purchase behavior. Ensure GDPR compliance and data quality standards. Use customer data platforms (CDPs) for real-time data unification and AI model training.',
        askedBy: 'Data Engineer',
        time: '3 hours ago',
        avatar: '📈',
        isExpanded: false,
        tags: ['data-collection', 'customer-data', 'gdpr', 'data-quality']
      }
    ],
    'insights-dashboard': [
      {
        id: '23',
        question: 'What KPIs should our marketing insights dashboard prioritize?',
        answer: 'Focus on actionable metrics: Customer Acquisition Cost (CAC), Lifetime Value (LTV), Marketing Qualified Leads (MQLs), conversion rates by channel, engagement scoring, and predictive churn indicators. Include real-time alerts for significant changes or opportunities.',
        askedBy: 'Analytics Manager',
        time: '5 hours ago',
        avatar: '📋',
        isExpanded: false,
        tags: ['dashboard', 'kpis', 'metrics', 'insights']
      }
    ],
    'performance-metrics': [
      {
        id: '24',
        question: 'How do we measure the ROI of our AI marketing initiatives?',
        answer: 'Track: efficiency gains (time saved), revenue attribution (AI-influenced deals), cost reductions (automation savings), and customer experience improvements (satisfaction scores). Create baseline measurements before AI implementation for accurate comparison.',
        askedBy: 'Performance Analyst',
        time: '8 hours ago',
        avatar: '📐',
        isExpanded: false,
        tags: ['performance-metrics', 'roi', 'ai-marketing', 'measurement']
      }
    ],
    'ai-model-training': [
      {
        id: '25',
        question: 'What are the key considerations for training AI models on customer data?',
        answer: 'Ensure data quality and completeness, implement proper feature engineering, avoid bias in training datasets, and maintain model interpretability. Regular retraining is crucial as customer behavior evolves. Include feedback loops for continuous model improvement.',
        askedBy: 'ML Engineer',
        time: '1 day ago',
        avatar: '🧠',
        isExpanded: false,
        tags: ['ai-model-training', 'machine-learning', 'data-quality', 'bias']
      }
    ]
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [activeThread, setActiveThread] = useState('competitor-analysis');

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Auto-expand workspaces that contain matching threads and select first match
  useEffect(() => {
    if (searchQuery.trim()) {
      const matchingWorkspaces = new Set<string>();
      const searchLower = searchQuery.toLowerCase();
      
      // Filter threads that match by name or by tags in their messages
      const matchingThreads = threads.filter(thread => {
        // Check thread name
        if (thread.name.toLowerCase().includes(searchLower)) {
          return true;
        }
        
        // Check tags in thread messages
        const threadMsgs = threadMessages[thread.id] || [];
        return threadMsgs.some(msg => 
          msg.tags?.some(tag => tag.toLowerCase().includes(searchLower))
        );
      });
      
      // Find workspaces that contain matching threads
      matchingThreads.forEach(thread => {
        matchingWorkspaces.add(thread.category);
      });

      // Auto-expand workspaces with matching threads
      setExpandedSections(prev => {
        const newExpanded = { ...prev };
        matchingWorkspaces.forEach(workspace => {
          newExpanded[workspace] = true;
        });
        return newExpanded;
      });

      // Auto-select the first matching thread if there's an exact match or single result
      if (matchingThreads.length > 0) {
        const exactMatch = matchingThreads.find(thread => 
          thread.name.toLowerCase() === searchQuery.toLowerCase()
        );
        
        if (exactMatch) {
          // Exact match found, select it
          setActiveThread(exactMatch.id);
          setThreads(prev => prev.map(thread => ({
            ...thread,
            isActive: thread.id === exactMatch.id
          })));
        } else if (matchingThreads.length === 1) {
          // Only one match, auto-select it
          const singleMatch = matchingThreads[0];
          setActiveThread(singleMatch.id);
          setThreads(prev => prev.map(thread => ({
            ...thread,
            isActive: thread.id === singleMatch.id
          })));
        }
      }
    }
  }, [searchQuery, threads]);

  const filteredThreads = threads.filter(thread => {
    const searchLower = searchQuery.toLowerCase();
    
    // Match by thread name
    if (thread.name.toLowerCase().includes(searchLower)) {
      return true;
    }
    
    // Match by tags in thread messages
    const threadMsgs = threadMessages[thread.id] || [];
    return threadMsgs.some(msg => 
      msg.tags?.some(tag => tag.toLowerCase().includes(searchLower))
    );
  });

  const getThreadsByCategory = (category: string) => {
    return filteredThreads.filter(thread => thread.category === category);
  };

  // Function to highlight matching text in thread names
  const highlightMatch = (text: string, query: string) => {
    if (!query.trim()) return text;
    
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} className="bg-yellow-200 dark:bg-yellow-600/30 px-0.5 rounded">
          {part}
        </span>
      ) : part
    );
  };

  const selectThread = (threadId: string) => {
    setActiveThread(threadId);
    setThreads(prev => prev.map(thread => ({
      ...thread,
      isActive: thread.id === threadId
    })));
    // Load messages for the selected thread
    setChatMessages(threadMessages[threadId] || []);
  };

  const toggleMessage = (messageId: string) => {
    setChatMessages(prev => prev.map(msg => ({
      ...msg,
      isExpanded: msg.id === messageId ? !msg.isExpanded : msg.isExpanded
    })));
  };

  const handleSendMessage = () => {
    if (newMessage.trim() || attachedFiles.length > 0) {
      const attachments = attachedFiles.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type
      }));
      
      let answerText = 'This is a sample answer. In a real application, this would be generated by the AI model';
      if (selectedTools.length > 0) {
        const toolNames = selectedTools.map(toolId => 
          searchTools.find(t => t.id === toolId)?.name || toolId
        ).join(', ');
        answerText += ` using the following tools: ${toolNames}`;
      }
      answerText += '.';
      
      const questionText = newMessage || `Attached ${attachedFiles.length} file(s)`;
      const newMsg: ChatMessage = {
        id: Date.now().toString(),
        question: questionText,
        answer: answerText,
        askedBy: 'You',
        time: 'Just now',
        avatar: '👤',
        isExpanded: false,
        attachments: attachments.length > 0 ? attachments : undefined,
        tags: generateTags(questionText)
      };
      setChatMessages(prev => [...prev, newMsg]);
      setNewMessage('');
      setAttachedFiles([]);
      // Keep selected tools for next message
    }
  };

  const handleFileAttachment = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      setAttachedFiles(prev => [...prev, ...Array.from(files)]);
    }
  };

  const removeAttachedFile = (index: number) => {
    setAttachedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const toggleTool = (toolId: string) => {
    setSelectedTools(prev => 
      prev.includes(toolId) 
        ? prev.filter(id => id !== toolId)
        : [...prev, toolId]
    );
  };

  const handleSettingsClick = () => {
    setShowSettingsDropdown(!showSettingsDropdown);
  };

  const handleCreateThread = (category: string) => {
    if (newThreadName.trim()) {
      const timestamp = Date.now();
      const newThread: Thread = {
        id: `${category}-${newThreadName.toLowerCase().replace(/\s+/g, '-')}-${timestamp}`,
        name: newThreadName,
        time: 'Just now',
        isActive: false,
        category: category
      };
      setThreads(prev => [newThread, ...prev]);
      setNewThreadName('');
    }
  };

  const handleThreadInputKeyPress = (e: React.KeyboardEvent, category: string) => {
    if (e.key === 'Enter') {
      handleCreateThread(category);
    }
  };

  const handleCreateWorkspace = () => {
    if (newWorkspaceName.trim()) {
      const workspaceId = newWorkspaceName.toLowerCase().replace(/\s+/g, '-');
      setWorkspaces(prev => [...prev, workspaceId]);
      setExpandedSections(prev => ({ ...prev, [workspaceId]: false }));
      setNewWorkspaceName('');
      setShowNewWorkspaceInput(false);
    }
  };

  const handleNewWorkspaceClick = () => {
    setShowNewWorkspaceInput(true);
  };

  const handleWorkspaceKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCreateWorkspace();
    } else if (e.key === 'Escape') {
      setShowNewWorkspaceInput(false);
      setNewWorkspaceName('');
    }
  };

  const handlePromptSettingsClick = () => {
    setShowPromptSettings(!showPromptSettings);
  };

  const selectPrompt = (prompt: PromptItem) => {
    setCustomPrompt(prompt.content);
    setShowPromptSettings(false);
  };

  const getAllPrompts = () => promptLibrary;
  const getSharedPrompts = () => promptLibrary.filter(prompt => prompt.isShared);

  // Function to generate tags based on message content
  const generateTags = (message: string): string[] => {
    const words = message.toLowerCase().split(/\s+/);
    const tagKeywords = [
      'development', 'setup', 'nodejs', 'environment', 'install', 'config',
      'design', 'ui', 'ux', 'interface', 'layout', 'style', 'css', 'html',
      'react', 'javascript', 'typescript', 'frontend', 'backend', 'api',
      'database', 'sql', 'mongodb', 'firebase', 'auth', 'authentication',
      'deployment', 'production', 'staging', 'test', 'testing', 'debug',
      'meeting', 'team', 'collaboration', 'communication', 'discussion',
      'deadline', 'schedule', 'timeline', 'roadmap', 'planning', 'feature',
      'bug', 'issue', 'fix', 'error', 'problem', 'solution',
      'performance', 'optimization', 'security', 'accessibility', 'mobile',
      'responsive', 'animation', 'transition', 'component', 'library'
    ];
    
    const tags: string[] = [];
    
    // Check for keyword matches
    words.forEach(word => {
      const cleanWord = word.replace(/[^\w]/g, '');
      if (tagKeywords.includes(cleanWord) && !tags.includes(cleanWord)) {
        tags.push(cleanWord);
      }
    });
    
    // Add general tags based on question type
    if (message.includes('?')) {
      if (message.toLowerCase().includes('how')) tags.push('how-to');
      if (message.toLowerCase().includes('what')) tags.push('information');
      if (message.toLowerCase().includes('when')) tags.push('schedule');
      if (message.toLowerCase().includes('why')) tags.push('explanation');
    }
    
    // Add current thread category as tag if not already present
    const currentThread = threads.find(t => t.id === activeThread);
    if (currentThread && !tags.includes(currentThread.category)) {
      tags.push(currentThread.category);
    }
    
    return tags.slice(0, 5); // Limit to 5 tags
  };

  // Voice functionality handlers
  const handleVoiceClick = () => {
    setShowVoiceInterface(true);
    startSpeechRecognition();
  };

  const startSpeechRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => {
        setIsListening(true);
      };
      
      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setVoiceTranscript(transcript);
      };
      
      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };
      
      recognition.onend = () => {
        setIsListening(false);
      };
      
      recognitionRef.current = recognition;
      recognition.start();
    } else {
      alert('Speech recognition is not supported in your browser.');
    }
  };

  const stopSpeechRecognition = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleVoiceSubmit = () => {
    if (voiceTranscript.trim()) {
      setNewMessage(voiceTranscript.trim());
      setVoiceTranscript('');
      setShowVoiceInterface(false);
      stopSpeechRecognition();
    }
  };

  const handleCloseVoice = () => {
    setShowVoiceInterface(false);
    setVoiceTranscript('');
    stopSpeechRecognition();
  };

  // Share functionality handlers
  const handleShareThread = (threadId: string) => {
    const thread = threads.find(t => t.id === threadId);
    if (thread) {
      const link = `${window.location.origin}/chat/thread/${threadId}`;
      setShareLink(link);
      setShowSharePopup(threadId);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      // You could add a toast notification here
      console.log('Link copied to clipboard');
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleCloseShare = () => {
    setShowSharePopup(null);
    setShareLink('');
  };

  // Initialize messages for the default active thread
  React.useEffect(() => {
    setChatMessages(threadMessages[activeThread] || []);
  }, [threadMessages, activeThread]);

  // Close dropdowns when clicking outside and handle ESC key for voice interface
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modelDropdownRef.current && !modelDropdownRef.current.contains(event.target as Node)) {
        setShowModelDropdown(false);
      }
      if (settingsDropdownRef.current && !settingsDropdownRef.current.contains(event.target as Node)) {
        setShowSettingsDropdown(false);
      }
      if (promptSettingsRef.current && !promptSettingsRef.current.contains(event.target as Node)) {
        setShowPromptSettings(false);
      }
      if (sharePopupRef.current && !sharePopupRef.current.contains(event.target as Node)) {
        setShowSharePopup(null);
      }
    };

    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && showVoiceInterface) {
        handleCloseVoice();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [showVoiceInterface]);

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900">
      {/* Left Sidebar */}
      <div className="w-80 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
        {/* Search Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <div className="relative">
            <span className="material-icons-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 text-sm">
              search
            </span>
            <input
              type="text"
              placeholder="Search threads..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto">
          {workspaces.map((workspace) => (
            <div key={workspace} className="p-2">
              <button
                onClick={() => toggleSection(workspace)}
                className="flex items-center gap-2 w-full p-2 text-left text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
              >
                <span className="material-icons-outlined text-sm">
                  {expandedSections[workspace] ? 'expand_more' : 'chevron_right'}
                </span>
                <span className="material-icons-outlined text-sm">folder</span>
                <span className="capitalize">{workspace.replace('-', ' ')}</span>
              </button>
              
              {expandedSections[workspace] && (
                <div className="ml-6 mt-1 space-y-1">
                  {getThreadsByCategory(workspace).map((thread) => (
                    <div
                      key={thread.id}
                      onClick={() => selectThread(thread.id)}
                      className={`flex items-center gap-2 p-2 rounded text-sm cursor-pointer transition-colors ${
                        thread.isActive
                          ? 'bg-primary/10 text-primary font-medium'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="text-xs">#</span>
                      <span className="flex-1 truncate">{highlightMatch(thread.name, searchQuery)}</span>
                      <span className="text-xs text-slate-400">{thread.time}</span>
                    </div>
                  ))}
                  {getThreadsByCategory(workspace).length === 0 && (
                    <div className="text-sm text-slate-400 p-2">No threads yet</div>
                  )}
                  
                  {/* New Thread Input */}
                  <div className="flex items-center gap-2 p-2">
                    <span className="text-xs text-slate-400">#</span>
                    <input
                      type="text"
                      placeholder="Add new thread..."
                      value={newThreadName}
                      onChange={(e) => setNewThreadName(e.target.value)}
                      onKeyPress={(e) => handleThreadInputKeyPress(e, workspace)}
                      className="flex-1 bg-transparent text-sm text-slate-600 dark:text-slate-400 placeholder-slate-400 focus:outline-none border-0"
                    />
                    <button
                      onClick={() => handleCreateThread(workspace)}
                      disabled={!newThreadName.trim()}
                      className="p-1 hover:bg-slate-200 dark:hover:bg-slate-700 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="material-icons-outlined text-xs text-slate-500 dark:text-slate-400">add</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
          
          {/* No Results Message */}
          {searchQuery.trim() && filteredThreads.length === 0 && (
            <div className="p-4 text-center">
              <div className="text-slate-400 dark:text-slate-500">
                <span className="material-icons-outlined text-2xl mb-2 block">search_off</span>
                <p className="text-sm">No threads found for "{searchQuery}"</p>
                <p className="text-xs mt-1">Try searching with different keywords</p>
              </div>
            </div>
          )}
        </div>

        {/* New Workspace Button */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          {showNewWorkspaceInput ? (
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Enter workspace name..."
                value={newWorkspaceName}
                onChange={(e) => setNewWorkspaceName(e.target.value)}
                onKeyPress={handleWorkspaceKeyPress}
                autoFocus
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleCreateWorkspace}
                  disabled={!newWorkspaceName.trim()}
                  className="flex-1 bg-primary hover:bg-primary/90 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Save
                </button>
                <button
                  onClick={() => {
                    setShowNewWorkspaceInput(false);
                    setNewWorkspaceName('');
                  }}
                  className="flex-1 bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={handleNewWorkspaceClick}
              className="w-full bg-primary hover:bg-primary/90 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              New Workspace
            </button>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold text-slate-800 dark:text-white">
                # {threads.find(t => t.isActive)?.name || 'project-q-and-a'}
              </h1>
            </div>
            <div className="flex items-center gap-2 relative">
              <div className="relative" ref={sharePopupRef}>
                <button 
                  onClick={() => handleShareThread(activeThread)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  title="Share thread"
                >
                  <span className="material-icons-outlined text-slate-500 dark:text-slate-400">share</span>
                </button>
                
                {/* Share Popup */}
                {showSharePopup === activeThread && (
                  <div className="absolute top-full right-0 mt-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium text-gray-900">Share Thread</h3>
                        <button
                          onClick={handleCloseShare}
                          className="p-1 hover:bg-gray-100 rounded transition-colors"
                        >
                          <span className="material-icons-outlined text-sm text-gray-500">close</span>
                        </button>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-4">
                        Share this conversation with others. Anyone with the link can view this thread.
                      </p>
                      
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">
                            Share Link
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={shareLink}
                              readOnly
                              className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 focus:outline-none"
                            />
                            <button
                              onClick={handleCopyLink}
                              className="px-2 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors flex items-center gap-1"
                            >
                              <span className="material-icons-outlined text-xs">content_copy</span>
                              Copy
                            </button>
                          </div>
                        </div>
                        
                        <div className="pt-2 border-t border-gray-200">
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <span className="material-icons-outlined text-sm">info</span>
                            <span>This link will remain active as long as the thread exists</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Custom Prompt Section */}
        <div className="bg-gray-50 border-b border-gray-200">
          {/* Toggle Header */}
          <div className="p-4 pb-2">
            <button
              onClick={() => setShowPromptSection(!showPromptSection)}
              className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            >
              <span className={`material-icons-outlined text-lg transition-transform ${
                showPromptSection ? 'rotate-180' : ''
              }`}>
                expand_more
              </span>
              <span>Custom Prompt</span>
            </button>
          </div>
          
          {/* Collapsible Content */}
          {showPromptSection && (
            <div className="px-4 pb-4">
              <div className="space-y-3">
                <textarea
                  placeholder="Enter a custom prompt to guide the conversation..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-vertical"
                />
                <div className="flex items-center gap-3">
                  <button className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors border border-gray-200">
                    Save Prompts
                  </button>
                  <div className="relative" ref={promptSettingsRef}>
                    <button 
                      onClick={handlePromptSettingsClick}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <span className="material-icons-outlined text-gray-500">settings</span>
                    </button>
                    
                    {/* Prompt Settings Popup */}
                    {showPromptSettings && (
                      <div className="absolute top-full right-0 mt-2 w-96 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                        <div className="p-4">
                          {/* Tabs */}
                          <div className="flex mb-4 bg-gray-100 rounded-lg p-1">
                            <button
                              onClick={() => setActivePromptTab('all')}
                              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                                activePromptTab === 'all'
                                  ? 'bg-white text-gray-900 shadow-sm'
                                  : 'text-gray-600 hover:text-gray-900'
                              }`}
                            >
                              All
                            </button>
                            <button
                              onClick={() => setActivePromptTab('shared')}
                              className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                                activePromptTab === 'shared'
                                  ? 'bg-white text-gray-900 shadow-sm'
                                  : 'text-gray-600 hover:text-gray-900'
                              }`}
                            >
                              Shared
                            </button>
                          </div>
                          
                          {/* Prompt List */}
                          <div className="max-h-64 overflow-y-auto space-y-2">
                            {(activePromptTab === 'all' ? getAllPrompts() : getSharedPrompts()).map((prompt) => (
                              <div
                                key={prompt.id}
                                onClick={() => selectPrompt(prompt)}
                                className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                              >
                                <div className="flex items-start justify-between mb-2">
                                  <h4 className="font-medium text-gray-900 text-sm">{prompt.title}</h4>
                                  {prompt.isShared && (
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                      <span className="material-icons-outlined text-sm">person</span>
                                      <span>{prompt.sharedBy?.name}</span>
                                    </div>
                                  )}
                                </div>
                                {prompt.isShared && prompt.sharedBy && (
                                  <div className="flex items-center gap-2 mb-2">
                                    <span className="text-sm">{prompt.sharedBy.avatar}</span>
                                    <span className="text-xs text-gray-600">Shared by {prompt.sharedBy.name}</span>
                                  </div>
                                )}
                                <p className="text-xs text-gray-600 line-clamp-2">{prompt.content}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
          {chatMessages.map((message) => (
            <div key={message.id} className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm">
                  {message.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-900">{message.askedBy}</span>
                      <span className="text-xs text-gray-500">{message.time}</span>
                    </div>
                    <button
                      onClick={() => toggleMessage(message.id)}
                      className="text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      <span className="material-icons-outlined text-sm">
                        {message.isExpanded ? 'expand_less' : 'expand_more'}
                      </span>
                    </button>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <p className="text-gray-800 text-sm">{message.question}</p>
                    
                    {/* Display attachments if any */}
                    {message.attachments && message.attachments.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.attachments.map((attachment, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-2 px-2 py-1 bg-white border border-gray-200 rounded text-xs"
                          >
                            <span className="material-icons-outlined text-gray-600 text-sm">
                              {attachment.type.startsWith('image/') ? 'image' : 
                               attachment.type.startsWith('video/') ? 'videocam' :
                               attachment.type.startsWith('audio/') ? 'audiotrack' :
                               attachment.type.includes('pdf') ? 'picture_as_pdf' :
                               'description'}
                            </span>
                            <span className="text-gray-700 truncate max-w-24">{attachment.name}</span>
                            <span className="text-gray-500">({formatFileSize(attachment.size)})</span>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Display tags */}
                    {message.tags && message.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full border border-blue-200 hover:bg-blue-200 transition-colors"
                          >
                            <span className="material-icons-outlined text-xs mr-1">tag</span>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {message.isExpanded && (
                    <div className="bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="material-icons-outlined text-blue-600 text-sm">smart_toy</span>
                        <span className="text-sm font-medium text-blue-700">AI Assistant</span>
                      </div>
                      <p className="text-gray-800 text-sm">{message.answer}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {filteredThreads.length === 0 && searchQuery && (
            <div className="text-center text-gray-400 py-8">
              No threads found matching "{searchQuery}"
            </div>
          )}
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <div className="relative" ref={modelDropdownRef}>
              <div className="flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm border border-blue-200">
                <span className="material-icons-outlined text-sm">psychology</span>
                <span>{selectedModel}</span>
                <button 
                  onClick={() => setShowModelDropdown(!showModelDropdown)}
                  className="hover:bg-blue-200 rounded p-1 transition-colors"
                >
                  <span className={`material-icons-outlined text-sm transition-transform ${showModelDropdown ? 'rotate-180' : ''}`}>expand_more</span>
                </button>
              </div>
              
              {/* AI Models Dropdown */}
              {showModelDropdown && (
                <div className="absolute bottom-full left-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-64">
                  <div className="max-h-96 overflow-y-auto">
                    {Object.entries(aiModels).map(([category, models]) => (
                      <div key={category} className="py-2">
                        <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider bg-gray-50">
                          {category}
                        </div>
                        {models.map((model) => (
                          <button
                            key={model}
                            onClick={() => {
                              setSelectedModel(model);
                              setShowModelDropdown(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 transition-colors ${
                              selectedModel === model ? 'bg-blue-100 text-blue-700 font-medium' : 'text-gray-700'
                            }`}
                          >
                            {model}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <button 
              onClick={handleFileAttachment}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <span className="material-icons-outlined text-gray-500">attach_file</span>
            </button>
            <div className="relative" ref={settingsDropdownRef}>
              <button
                onClick={handleSettingsClick}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <span className="material-icons-outlined text-gray-500">more_vert</span>
              </button>
              
              {/* Search Tools Dropdown */}
              {showSettingsDropdown && (
                <div className="absolute bottom-full left-0 mb-2 w-72 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="p-2">
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 px-2">Search Tools</div>
                    {searchTools.map((tool) => (
                      <label
                        key={tool.id}
                        className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={selectedTools.includes(tool.id)}
                          onChange={() => toggleTool(tool.id)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="material-icons-outlined text-gray-600 text-sm">{tool.icon}</span>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-700">{tool.name}</div>
                          <div className="text-xs text-gray-500">{tool.description}</div>
                        </div>
                      </label>
                    ))}
                    {selectedTools.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <div className="text-xs text-gray-500 px-3">
                          {selectedTools.length} tool{selectedTools.length > 1 ? 's' : ''} selected
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              multiple
              onChange={handleFileChange}
              className="hidden"
              accept="*/*"
            />
            <div className="flex-1 relative">
              {/* Attached Files Display */}
              {attachedFiles.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-2">
                  {attachedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-lg text-sm"
                    >
                      <span className="material-icons-outlined text-blue-600 text-sm">
                        {file.type.startsWith('image/') ? 'image' : 
                         file.type.startsWith('video/') ? 'videocam' :
                         file.type.startsWith('audio/') ? 'audiotrack' :
                         file.type.includes('pdf') ? 'picture_as_pdf' :
                         'description'}
                      </span>
                      <span className="text-blue-800 truncate max-w-32">{file.name}</span>
                      <span className="text-blue-600 text-xs">({formatFileSize(file.size)})</span>
                      <button
                        onClick={() => removeAttachedFile(index)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                      >
                        <span className="material-icons-outlined text-sm">close</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Selected Tools Display */}
              {selectedTools.length > 0 && (
                <div className="mb-2 flex flex-wrap gap-2">
                  {selectedTools.map((toolId) => {
                    const tool = searchTools.find(t => t.id === toolId);
                    return tool ? (
                      <div
                        key={toolId}
                        className="flex items-center gap-2 px-2 py-1 bg-green-50 border border-green-200 rounded-lg text-xs"
                      >
                        <span className="material-icons-outlined text-green-600 text-sm">{tool.icon}</span>
                        <span className="text-green-800">{tool.name}</span>
                        <button
                          onClick={() => toggleTool(toolId)}
                          className="text-green-600 hover:text-green-800 transition-colors"
                        >
                          <span className="material-icons-outlined text-sm">close</span>
                        </button>
                      </div>
                    ) : null;
                  })}
                </div>
              )}
              
              <input
                type="text"
                placeholder="Ask a question..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button
              onClick={handleVoiceClick}
              className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
              title="Voice input"
            >
              <span className="material-icons-outlined text-sm">mic</span>
            </button>
            <button
              onClick={handleSendMessage}
              disabled={!newMessage.trim() && attachedFiles.length === 0}
              className="p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
            >
              <span className="material-icons-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen Voice Interface */}
      {showVoiceInterface && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
          <div className="w-full h-full bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex flex-col items-center justify-center text-white relative">
            {/* Close button */}
            <button
              onClick={handleCloseVoice}
              className="absolute top-6 right-6 p-3 hover:bg-white/20 rounded-full transition-colors"
            >
              <span className="material-icons-outlined text-2xl">close</span>
            </button>

            {/* Voice interface content */}
            <div className="text-center space-y-8 max-w-2xl px-8">
              {/* Status indicator */}
              <div className="space-y-4">
                <div className={`mx-auto w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${
                  isListening 
                    ? 'bg-red-500/30 animate-pulse shadow-lg shadow-red-500/50' 
                    : 'bg-white/20'
                }`}>
                  <span className={`material-icons-outlined transition-all duration-500 ${
                    isListening ? 'text-6xl text-red-300' : 'text-5xl text-white/70'
                  }`}>
                    {isListening ? 'mic' : 'mic_none'}
                  </span>
                </div>
                
                <h2 className="text-3xl font-light">
                  {isListening ? 'Listening...' : 'Speak with AI'}
                </h2>
                
                <p className="text-xl text-white/70">
                  {isListening 
                    ? 'Speak now, I\'m listening to your question'
                    : 'Click the microphone to start speaking'
                  }
                </p>
              </div>

              {/* Transcript display */}
              {voiceTranscript && (
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <h3 className="text-lg font-medium mb-3 text-white/90">Your message:</h3>
                  <p className="text-xl leading-relaxed">{voiceTranscript}</p>
                </div>
              )}

              {/* Controls */}
              <div className="flex gap-4 justify-center">
                {!isListening ? (
                  <button
                    onClick={startSpeechRecognition}
                    className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-full text-lg font-medium transition-colors flex items-center gap-3"
                  >
                    <span className="material-icons-outlined">mic</span>
                    Start Speaking
                  </button>
                ) : (
                  <button
                    onClick={stopSpeechRecognition}
                    className="px-8 py-4 bg-red-600 hover:bg-red-700 rounded-full text-lg font-medium transition-colors flex items-center gap-3"
                  >
                    <span className="material-icons-outlined">stop</span>
                    Stop Recording
                  </button>
                )}
                
                {voiceTranscript && (
                  <button
                    onClick={handleVoiceSubmit}
                    className="px-8 py-4 bg-green-600 hover:bg-green-700 rounded-full text-lg font-medium transition-colors flex items-center gap-3"
                  >
                    <span className="material-icons-outlined">send</span>
                    Send Message
                  </button>
                )}
              </div>

              {/* Instructions */}
              <div className="text-sm text-white/60 space-y-2">
                <p>• Speak clearly and naturally</p>
                <p>• Your browser may ask for microphone permission</p>
                <p>• Press ESC to close this interface</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatWorkspaces;
