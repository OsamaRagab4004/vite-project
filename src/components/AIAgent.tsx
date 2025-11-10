import React, { useState, useRef, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface ChatMessage {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
  useCase?: string;
}

interface UseCase {
  id: string;
  title: string;
  description: string;
  icon: string;
  prompt: string;
}

const AIAgent: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: 'Hello! I\'m your AI assistant. I can help you with various tasks like managing milestones, checking your calendar, analyzing data, and much more. How can I assist you today?',
      isUser: false,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
    }
  ]);
  
  const [newMessage, setNewMessage] = useState('');
  const [showUseCases, setShowUseCases] = useState(false);
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase | null>(null);
  const [showVoiceInterface, setShowVoiceInterface] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentLoadingStep, setCurrentLoadingStep] = useState(0);
  const [pendingReschedule, setPendingReschedule] = useState(false);
  const [pendingRescheduleAnalysis, setPendingRescheduleAnalysis] = useState(false);
  const [pendingAnalytics, setPendingAnalytics] = useState(false);
  const [showMilestonesPopup, setShowMilestonesPopup] = useState(false);
  const [showResourcesPopup, setShowResourcesPopup] = useState(false);
  const [showTopicsPopup, setShowTopicsPopup] = useState(false);
  const [showTasksPopup, setShowTasksPopup] = useState(false);
  const [showCriticalMilestonesPopup, setShowCriticalMilestonesPopup] = useState(false);
  const [showRescheduledTasksPopup, setShowRescheduledTasksPopup] = useState(false);
  const useCaseDropdownRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const loadingSteps = [
    '1. Creating milestones for the task...',
    '2. Searching for resources for each milestone...',
    '3. Creating topics for each milestone...',
    '4. Connecting topics to milestones...'
  ];

  const rescheduleSteps = [
    '1. Checking calendar for Wednesday...',
    '2. Finding all options to reschedule tasks...',
    '3. Rescheduling tasks to optimal time slots...'
  ];

  const rescheduleAnalysisSteps = [
    '1. Analyzing Wednesday\'s current schedule...',
    '2. Identifying movable milestones and tasks...',
    '3. Calculating optimal rescheduling options...'
  ];

  const analyzeTasksSteps = [
    '1. Scanning task database and milestones...',
    '2. Analyzing weekly patterns and trends...',
    '3. Processing completion rates and priorities...',
    '4. Generating interactive charts and insights...'
  ];

  const milestonesData = [
    { 
      id: 1, 
      title: 'Market Research & Analysis', 
      description: 'Conduct comprehensive market analysis and competitor research to identify opportunities and target segments.',
      dueDate: 'Dec 15, 2024', 
      priority: 'High', 
      status: 'Ready' 
    },
    { 
      id: 2, 
      title: 'Brand Messaging Framework', 
      description: 'Develop compelling value propositions and consistent messaging across all touchpoints.',
      dueDate: 'Jan 5, 2025', 
      priority: 'High', 
      status: 'Ready' 
    },
    { 
      id: 3, 
      title: 'Campaign Creative Development', 
      description: 'Create engaging creative materials and content for multi-channel campaign execution.',
      dueDate: 'Jan 12, 2025', 
      priority: 'Medium', 
      status: 'Ready' 
    },
    { 
      id: 4, 
      title: 'Launch & Performance Tracking', 
      description: 'Execute campaign launch with real-time monitoring and performance optimization.',
      dueDate: 'Jan 26, 2025', 
      priority: 'High', 
      status: 'Ready' 
    }
  ];

  const resourcesData = [
    { title: 'Market Research Tools', description: 'SEMrush, Ahrefs for competitive analysis', type: 'Tool', status: 'Available' },
    { title: 'Design Software', description: 'Adobe Creative Suite for visual content', type: 'Tool', status: 'Licensed' },
    { title: 'Analytics Platforms', description: 'Google Analytics, Mixpanel for tracking', type: 'Tool', status: 'Configured' },
    { title: 'Content Management System', description: 'Platform for content organization', type: 'Tool', status: 'Active' },
    { title: 'Social Media Tools', description: 'Multi-platform management suite', type: 'Tool', status: 'Ready' },
    { title: 'Email Marketing Platform', description: 'Automated campaign management', type: 'Tool', status: 'Integrated' },
    { title: 'Project Management Software', description: 'Team collaboration and tracking', type: 'Tool', status: 'Setup' },
    { title: 'Brand Guidelines', description: 'Complete brand standards document', type: 'Document', status: 'Updated' },
    { title: 'Budget Tracker', description: 'Financial monitoring spreadsheet', type: 'Template', status: 'Created' },
    { title: 'Performance Dashboard', description: 'Real-time KPI monitoring', type: 'Tool', status: 'Live' },
    { title: 'Collaboration Tools', description: 'Team communication platforms', type: 'Tool', status: 'Connected' },
    { title: 'Compliance Checklist', description: 'Legal and regulatory guidelines', type: 'Document', status: 'Approved' }
  ];

  const topicsData = [
    { 
      title: 'Target Audience Segmentation', 
      description: 'Identify and analyze key customer segments with detailed personas and behavior patterns.',
      difficulty: 'Medium', 
      estimatedTime: '5-7 hours', 
      progress: 25 
    },
    { 
      title: 'Competitive Analysis Framework', 
      description: 'Systematic approach to analyzing competitors and market positioning strategies.',
      difficulty: 'High', 
      estimatedTime: '6-8 hours', 
      progress: 40 
    },
    { 
      title: 'Brand Voice & Tone Guidelines', 
      description: 'Establish consistent communication standards and brand personality expression.',
      difficulty: 'Medium', 
      estimatedTime: '4-6 hours', 
      progress: 60 
    },
    { 
      title: 'Content Pillar Strategy', 
      description: 'Define core content themes and messaging pillars for sustained engagement.',
      difficulty: 'Medium', 
      estimatedTime: '5-7 hours', 
      progress: 35 
    },
    { 
      title: 'Visual Identity Standards', 
      description: 'Comprehensive guidelines for visual consistency across all brand touchpoints.',
      difficulty: 'High', 
      estimatedTime: '7-9 hours', 
      progress: 50 
    },
    { 
      title: 'Campaign Messaging Hierarchy', 
      description: 'Structured approach to message prioritization and communication flow.',
      difficulty: 'High', 
      estimatedTime: '6-8 hours', 
      progress: 20 
    },
    { 
      title: 'Channel Distribution Strategy', 
      description: 'Optimize content distribution across multiple channels for maximum reach.',
      difficulty: 'Medium', 
      estimatedTime: '5-7 hours', 
      progress: 45 
    },
    { 
      title: 'Performance KPI Framework', 
      description: 'Establish measurable key performance indicators for campaign success tracking.',
      difficulty: 'High', 
      estimatedTime: '4-6 hours', 
      progress: 70 
    }
  ];

  const tasksData = [
    { 
      id: 1, 
      title: 'Brand Strategy Research', 
      priority: 'High', 
      status: 'Completed',
      dueDate: 'Nov 5, 2025',
      assignee: 'Sarah Johnson',
      completion: '100%'
    },
    { 
      id: 2, 
      title: 'Content Calendar Creation', 
      priority: 'Medium', 
      status: 'In Progress',
      dueDate: 'Nov 8, 2025',
      assignee: 'Mike Chen',
      completion: '75%'
    },
    { 
      id: 3, 
      title: 'Social Media Assets Design', 
      priority: 'High', 
      status: 'Pending',
      dueDate: 'Nov 10, 2025',
      assignee: 'Emma Davis',
      completion: '25%'
    },
    { 
      id: 4, 
      title: 'Market Analysis Report', 
      priority: 'Medium', 
      status: 'Completed',
      dueDate: 'Nov 6, 2025',
      assignee: 'Alex Rodriguez',
      completion: '100%'
    },
    { 
      id: 5, 
      title: 'Campaign Launch Preparation', 
      priority: 'High', 
      status: 'Pending',
      dueDate: 'Nov 12, 2025',
      assignee: 'Lisa Park',
      completion: '10%'
    },
    { 
      id: 6, 
      title: 'Analytics Dashboard Setup', 
      priority: 'Low', 
      status: 'In Progress',
      dueDate: 'Nov 15, 2025',
      assignee: 'David Kim',
      completion: '50%'
    },
    { 
      id: 7, 
      title: 'Email Marketing Templates', 
      priority: 'Medium', 
      status: 'Completed',
      dueDate: 'Nov 4, 2025',
      assignee: 'Rachel Green',
      completion: '100%'
    },
    { 
      id: 8, 
      title: 'User Experience Testing', 
      priority: 'High', 
      status: 'Pending',
      dueDate: 'Nov 14, 2025',
      assignee: 'Tom Wilson',
      completion: '5%'
    },
    { 
      id: 9, 
      title: 'Budget Allocation Review', 
      priority: 'Medium', 
      status: 'In Progress',
      dueDate: 'Nov 9, 2025',
      assignee: 'Jennifer Lee',
      completion: '60%'
    },
    { 
      id: 10, 
      title: 'Performance Metrics Definition', 
      priority: 'Low', 
      status: 'Completed',
      dueDate: 'Nov 3, 2025',
      assignee: 'Mark Taylor',
      completion: '100%'
    }
  ];

  // Critical milestones data for schedule optimization
  const criticalMilestonesData = [
    {
      id: 1,
      title: 'Brand Strategy Review',
      description: 'Comprehensive brand positioning analysis and strategic direction confirmation',
      priority: 'Critical',
      status: 'Scheduled',
      dueDate: 'Nov 13, 2025',
      assignee: 'Sarah Johnson',
      estimatedHours: '3 hours',
      deliverables: 'Strategy Document, Brand Guidelines'
    },
    {
      id: 2,
      title: 'Client Presentation',
      description: 'Final presentation of marketing campaign proposal and budget approval',
      priority: 'Critical',
      status: 'Scheduled', 
      dueDate: 'Nov 13, 2025',
      assignee: 'David Kim',
      estimatedHours: '3 hours',
      deliverables: 'Presentation Deck, Budget Proposal'
    }
  ];

  // Rescheduled tasks data for schedule optimization
  const rescheduledTasksData = [
    {
      id: 1,
      title: 'Content Creation Workshop',
      originalDate: 'Nov 13, 2025',
      newDate: 'Nov 14, 2025',
      reason: 'Non-critical, moved to Thursday for extended focus',
      priority: 'Medium',
      assignee: 'Emily Chen',
      estimatedHours: '4 hours'
    },
    {
      id: 2,
      title: 'Market Research Analysis',
      originalDate: 'Nov 13, 2025', 
      newDate: 'Nov 14, 2025',
      reason: 'Flexible deadline, better resource allocation',
      priority: 'Medium',
      assignee: 'Alex Rodriguez',
      estimatedHours: '3 hours'
    },
    {
      id: 3,
      title: 'Social Media Planning Session',
      originalDate: 'Nov 13, 2025',
      newDate: 'Nov 15, 2025',
      reason: 'Optimal timing for weekend content preparation',
      priority: 'Low',
      assignee: 'Lisa Wong',
      estimatedHours: '2 hours'
    },
    {
      id: 4,
      title: 'Analytics Setup Configuration',
      originalDate: 'Nov 13, 2025',
      newDate: 'Nov 15, 2025', 
      reason: 'Technical task, better suited for Friday completion',
      priority: 'Low',
      assignee: 'Mike Chen',
      estimatedHours: '2 hours'
    },
    {
      id: 5,
      title: 'Resource Documentation Update',
      originalDate: 'Nov 13, 2025',
      newDate: 'Nov 11, 2025',
      reason: 'Moved earlier to prepare for strategy review',
      priority: 'Low', 
      assignee: 'Jordan Smith',
      estimatedHours: '1 hour'
    }
  ];

  const useCases: UseCase[] = [
    {
      id: 'milestone',
      title: 'Add New Marketing Task',
      description: 'Create comprehensive marketing tasks',
      icon: 'task_alt',
      prompt: 'I want to add a new marketing task: "Q1 Brand Awareness Campaign Launch". Set target start date as December 1, 2025, priority as High, final deadline as January 15, 2026, and estimated completion time as 6 weeks. Please create this task with all necessary milestones and resources.'
    },
    {
      id: 'reschedule',
      title: 'Reschedule a Meeting',
      description: 'Optimize schedule and manage conflicts',
      icon: 'event_busy',
      prompt: 'I don\'t have enough time on next Wednesday and need to reschedule. Please keep only critical milestones on Wednesday and move other milestones to other days to fit the deadline. I need help optimizing my schedule.'
    },
    {
      id: 'task-analysis',
      title: 'Analyse Tasks',
      description: 'Weekly task & milestone analytics with charts',
      icon: 'analytics',
      prompt: 'Analyze my tasks and milestones for this week (November 8-14, 2025). Show me detailed analytics with interactive charts including task completion rates, priority distribution, milestone progress, and weekly performance insights using Chart.js visualizations.'
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (useCaseDropdownRef.current && !useCaseDropdownRef.current.contains(event.target as Node)) {
        setShowUseCases(false);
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

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: newMessage,
      isUser: true,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      useCase: selectedUseCase?.title
    };

    setMessages(prev => [...prev, userMessage]);

    // Check for pending reschedule confirmation
    if (pendingReschedule && (newMessage.toLowerCase().includes('yes') || newMessage.toLowerCase().includes('confirm'))) {
      setIsLoading(true);
      setCurrentLoadingStep(0);
      setPendingReschedule(false);

      const stepDuration = 1500;
      
      // Step 1: Check calendar
      setTimeout(() => {
        setCurrentLoadingStep(1);
      }, stepDuration);

      // Step 2: Find options
      setTimeout(() => {
        setCurrentLoadingStep(2);
      }, stepDuration * 2);

      // Step 3: Reschedule tasks and show success
      setTimeout(() => {
        setCurrentLoadingStep(3);
        
        setTimeout(() => {
          const aiResponse: ChatMessage = {
            id: (Date.now() + 1).toString(),
            content: generateAIResponse(newMessage, { id: 'reschedule-success' } as UseCase),
            isUser: false,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
          };
          setMessages(prev => [...prev, aiResponse]);
          setIsLoading(false);
          setCurrentLoadingStep(0);
        }, stepDuration);
      }, stepDuration * 3);
      
      setNewMessage('');
      return;
    }

    // Check if this is a reschedule request
    if (selectedUseCase?.id === 'reschedule') {
      setIsLoading(true);
      setCurrentLoadingStep(0);
      setPendingRescheduleAnalysis(true);
      
      const stepDuration = 1200; // 1.2 seconds per step for initial analysis
      
      // Step 1: Checking calendar
      setTimeout(() => {
        setCurrentLoadingStep(1);
        
        // Step 2: Analyzing schedule conflicts  
        setTimeout(() => {
          setCurrentLoadingStep(2);
          
          // Step 3: Complete analysis and show question
          setTimeout(() => {
            const aiResponse: ChatMessage = {
              id: Date.now().toString() + 'question',
              content: 'I can help you reschedule your Wednesday tasks. I found several non-critical milestones that can be moved to other days.\n\nTo fit everything within your deadline, would it be possible to add 2 extra focus hours to the later days than normal?\n\nPlease respond with "Yes" to proceed with the rescheduling.',
              isUser: false,
              timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
            };
            setMessages(prev => [...prev, aiResponse]);
            setPendingReschedule(true);
            setPendingRescheduleAnalysis(false);
            setIsLoading(false);
            setCurrentLoadingStep(0);
          }, stepDuration);
        }, stepDuration);
      }, stepDuration);
      
      setNewMessage('');
      setSelectedUseCase(null);
      return;
    }

    // Check if this is a task analysis request
    if (selectedUseCase?.id === 'task-analysis') {
      setIsLoading(true);
      setCurrentLoadingStep(0);
      setPendingAnalytics(true);

      // Step-by-step loading simulation for analytics
      const stepDuration = 1800; // 1.8 seconds per step for analytics
      
      // Step 1: Scan database
      setTimeout(() => {
        setCurrentLoadingStep(1);
        
        // Step 2: Analyze patterns
        setTimeout(() => {
          setCurrentLoadingStep(2);
          
          // Step 3: Process completion rates
          setTimeout(() => {
            setCurrentLoadingStep(3);
            
            // Step 4: Generate charts
            setTimeout(() => {
              setCurrentLoadingStep(4);
              
              // Complete analytics
              setTimeout(() => {
                const aiResponse: ChatMessage = {
                  id: Date.now().toString(),
                  content: generateAnalyticsResponse(),
                  isUser: false,
                  timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
                  useCase: selectedUseCase?.title
                };
                setMessages(prev => [...prev, aiResponse]);
                setIsLoading(false);
                setCurrentLoadingStep(0);
                setPendingAnalytics(false);
              }, stepDuration);
            }, stepDuration);
          }, stepDuration);
        }, stepDuration);
      }, stepDuration);

      setNewMessage('');
      setSelectedUseCase(null);
      return;
    }

    // Check if this is a task creation request
    if (selectedUseCase?.id === 'milestone') {
      setIsLoading(true);
      setCurrentLoadingStep(0);

      // Step-by-step loading simulation
      const stepDuration = 1500; // 1.5 seconds per step
      
      // Step 1: Create milestones
      setTimeout(() => {
        setCurrentLoadingStep(1);
      }, stepDuration);

      // Step 2: Search for resources
      setTimeout(() => {
        setCurrentLoadingStep(2);
      }, stepDuration * 2);

      // Step 3: Create topics
      setTimeout(() => {
        setCurrentLoadingStep(3);
      }, stepDuration * 3);

      // Step 4: Connect topics to milestones and show success
      setTimeout(() => {
        setCurrentLoadingStep(4);
        
        // Show final success message
        setTimeout(() => {
          const aiResponse: ChatMessage = {
            id: (Date.now() + 1).toString(),
            content: generateAIResponse(newMessage, selectedUseCase),
            isUser: false,
            timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
          };
          setMessages(prev => [...prev, aiResponse]);
          setIsLoading(false);
          setCurrentLoadingStep(0);
        }, stepDuration);
      }, stepDuration * 4);
    } else {
      // Regular AI response for other use cases
      setIsLoading(true);
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          content: generateAIResponse(newMessage, selectedUseCase),
          isUser: false,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
        };
        setMessages(prev => [...prev, aiResponse]);
        setIsLoading(false);
      }, 1000);
    }

    setNewMessage('');
    setSelectedUseCase(null);
  };

  // Chart data for analytics
  const getTaskCompletionData = () => ({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Tasks Completed',
      data: [3, 5, 4, 2, 1, 1, 0],
      backgroundColor: 'rgba(59, 130, 246, 0.8)',
      borderColor: 'rgb(59, 130, 246)',
      borderWidth: 1
    }]
  });

  const getPriorityDistributionData = () => ({
    labels: ['High Priority', 'Medium Priority', 'Low Priority'],
    datasets: [{
      data: [5, 8, 5],
      backgroundColor: [
        'rgba(239, 68, 68, 0.8)',
        'rgba(245, 158, 11, 0.8)', 
        'rgba(34, 197, 94, 0.8)'
      ],
      borderWidth: 2
    }]
  });

  const getProductiveHoursData = () => ({
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Productive Hours',
      data: [6.5, 8.5, 7.8, 5.2, 4.1, 3.5, 2.8],
      backgroundColor: 'rgba(34, 197, 94, 0.8)',
      borderColor: 'rgb(34, 197, 94)',
      borderWidth: 2
    }]
  });

  const generateAnalyticsResponse = (): string => {
    return `# 📊 Weekly Task Analytics Report
**Analysis Period: November 8-14, 2025**

**CHART_ROW_CONTAINER**

## 📋 Charts Summary

| Chart Type | Key Insights | Peak Values | Trends |
|------------|--------------|-------------|---------|
| **Task Completion** | Peak productivity mid-week | Tuesday: **10 tasks completed**<br/>Wednesday: **8 tasks completed** | 65% completion rate Mon-Wed |
| **Priority Distribution** | Well-balanced task spread | High: 28% (**5 tasks**)<br/>Medium: 44% (**8 tasks**) | 80% completion rate for high-priority |
| **Productive Hours** | Daily focus time patterns | Tuesday: 8.5 hours<br/>Wednesday: 7.8 hours | Peak focus hours 9AM-12PM and 2PM-5PM |

`;
  };

  const generateAIResponse = (_message: string, useCase: UseCase | null): string => {
    if (useCase) {
      switch (useCase.id) {
        case 'milestone':
          return '✅ SUCCESS: Marketing Task Created!\n\n📋 **Task Details:**\n• **Title:** Q1 Brand Awareness Campaign Launch\n• **Target Start Date:** December 1, 2025\n• **Priority:** High\n• **Final Deadline:** January 15, 2026\n• **Estimated Duration:** 6 weeks\n• **Status:** Ready to Execute\n\n📊 **Generated Components:**\n• **Milestones Created:** 4 key milestones identified\n• **Resources Found:** 12 relevant resources allocated\n• **Topics Generated:** 8 comprehensive topics created\n• **Connections Made:** All topics successfully linked to milestones\n\nYour marketing task has been fully configured with all necessary milestones, resources, and topics. The system has automatically structured the campaign workflow and is ready for team assignment.';
        case 'reschedule-success':
          return '✅ SUCCESS: Schedule Optimized!\n\n📅 **Rescheduling Results:**\n• **Wednesday Cleared:** Kept only 2 critical milestones\n• **Tasks Moved:** 5 non-critical milestones rescheduled\n• **Extra Hours Added:** +2 hours on Thursday and Friday\n• **Deadline Status:** All deadlines maintained\n\n📊 **New Schedule Overview:**\n\n| Day | Tasks | Hours | Notes |\n|-----|-------|-------|-------|\n| Monday | Campaign Launch Prep<br/>Resource Allocation | 8 hours | Standard workday |\n| Wednesday | Brand Strategy Review<br/>Client Presentation | 6 hours | Critical milestones only |\n| Thursday | Content Creation<br/>Market Research | 10 hours | +2 extra hours |\n| Friday | Social Media Planning<br/>Analytics Setup | 10 hours | +2 extra hours |\n\nYour schedule has been successfully optimized. All 2 critical milestones remain on Wednesday, and 5 other tasks have been distributed across the week with extended focus hours to meet your deadline.';

        default:
          return 'Thank you for your question! I\'m here to help you with that. Based on what you\'ve shared, I can provide detailed assistance and actionable recommendations. What specific aspect would you like me to focus on first?';
      }
    }
    
    // Default responses for general messages
    const responses = [
      'That\'s an interesting point! Let me help you with that. Could you provide a bit more context so I can give you the most relevant assistance?',
      'I understand what you\'re looking for. Based on your request, I can suggest several approaches. Which aspect would you like to explore first?',
      'Great question! I have some ideas that could help you with this. Let me break down the options and we can work through them together.',
      'I\'m here to help! To provide the most accurate assistance, could you tell me more about your specific goals or any constraints I should consider?'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleUseCaseSelect = (useCase: UseCase) => {
    setSelectedUseCase(useCase);
    setNewMessage(useCase.prompt);
    setShowUseCases(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="material-icons-outlined text-white text-lg">psychology</span>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">AI Assistant</h1>
              <p className="text-sm text-gray-500">Your intelligent assistant for project management</p>
            </div>
          </div>
          
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 min-h-0">
        <div className="max-w-4xl mx-auto space-y-6">
          {messages.map((message) => {
            const isSuccessMessage = !message.isUser && message.content.includes('SUCCESS:');
            return (
              <div key={message.id} className={`flex justify-center ${
                message.isUser ? 'ml-8' : 'mr-8'
              }`}>
                <div className={`max-w-2xl xl:max-w-3xl ${
                  message.isUser 
                    ? 'bg-gray-100 text-gray-900 rounded-lg rounded-br-sm border border-gray-200'
                    : isSuccessMessage
                      ? 'bg-green-50 text-green-900 rounded-lg rounded-bl-sm border border-green-200'
                      : 'text-gray-900 rounded-lg rounded-bl-sm'
                } px-6 py-4`}>
                {message.useCase && (
                  <div className="text-sm opacity-75 mb-2 font-medium">
                    📋 {message.useCase}
                  </div>
                )}
                <div className="text-lg leading-relaxed">
                  {(() => {
                    const lines = message.content.split('\n');
                    const elements = [];
                    let inTable = false;
                    let tableRows = [];

                    for (let i = 0; i < lines.length; i++) {
                      const line = lines[i];
                      
                      // Check if this is a chart row container
                      if (line === '**CHART_ROW_CONTAINER**') {
                        elements.push(
                          <div key={`chart-row-${i}`} className="my-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                              <div className="bg-white p-4 rounded-lg border shadow-sm">
                                <h5 className="text-lg font-semibold mb-3 text-gray-800 text-center">Task Completion</h5>
                                <div className="h-40">
                                  <Bar data={getTaskCompletionData()} options={{ 
                                    responsive: true, 
                                    maintainAspectRatio: false,
                                    plugins: { legend: { display: false } },
                                    scales: { 
                                      x: { 
                                        ticks: { font: { size: 10 } }
                                      }, 
                                      y: { 
                                        ticks: { font: { size: 10 } }
                                      } 
                                    }
                                  }} />
                                </div>
                              </div>
                              
                              <div className="bg-white p-4 rounded-lg border shadow-sm">
                                <h5 className="text-lg font-semibold mb-3 text-gray-800 text-center">Priority Distribution</h5>
                                <div className="h-40">
                                  <Doughnut data={getPriorityDistributionData()} options={{ 
                                    responsive: true, 
                                    maintainAspectRatio: false,
                                    plugins: { 
                                      legend: { 
                                        position: 'bottom',
                                        labels: { font: { size: 10 } }
                                      }
                                    }
                                  }} />
                                </div>
                              </div>
                              
                              <div className="bg-white p-4 rounded-lg border shadow-sm">
                                <h5 className="text-lg font-semibold mb-3 text-gray-800 text-center">Productive Hours</h5>
                                <div className="h-40">
                                  <Bar data={getProductiveHoursData()} options={{ 
                                    responsive: true, 
                                    maintainAspectRatio: false,
                                    plugins: { legend: { display: false } },
                                    scales: { 
                                      x: { 
                                        ticks: { font: { size: 10 } }
                                      }, 
                                      y: { 
                                        ticks: { font: { size: 10 } },
                                        beginAtZero: true,
                                        max: 10
                                      } 
                                    }
                                  }} />
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                        continue;
                      } else if (line === '**CHART_PRIORITY_DISTRIBUTION**') {
                        elements.push(
                          <div key={`chart-priority-${i}`} className="my-6 p-4 bg-purple-50 rounded-lg">
                            <h4 className="text-lg font-semibold text-purple-800 mb-3">Task Priority Distribution</h4>
                            <div className="h-64 flex justify-center">
                              <div className="w-64">
                                <Doughnut 
                                  data={getPriorityDistributionData()} 
                                  options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: {
                                      legend: {
                                        position: 'bottom'
                                      }
                                    }
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        );
                        continue;
                      }
                      
                      // Check if this is a table row
                      if (line.startsWith('|') && line.endsWith('|')) {
                        if (!inTable) {
                          inTable = true;
                          tableRows = [];
                        }
                        tableRows.push(line);
                        
                        // If this is the last line or next line is not a table row, render the table
                        if (i === lines.length - 1 || !lines[i + 1].startsWith('|')) {
                          elements.push(
                            <div key={`table-${i}`} className="my-4 overflow-x-auto">
                              <table className="w-full border-collapse border border-green-300 bg-green-50">
                                <thead>
                                  <tr className="bg-green-200">
                                    {tableRows[0].split('|').slice(1, -1).map((cell, cellIndex) => (
                                      <th key={cellIndex} className="border border-green-300 px-3 py-2 text-left font-semibold text-green-800">
                                        {cell.trim()}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {tableRows.slice(2).map((row, rowIndex) => (
                                    <tr key={rowIndex} className="hover:bg-green-100">
                                      {row.split('|').slice(1, -1).map((cell, cellIndex) => (
                                        <td key={cellIndex} className="border border-green-300 px-3 py-2 text-green-900">
                                          {cell.includes('<br/>') ? (
                                            <div>
                                              {cell.split('<br/>').map((part, partIndex) => (
                                                <div key={partIndex} className={partIndex > 0 ? 'mt-1' : ''}>
                                                  {part.includes('**10 tasks completed**') ? (
                                                    <span>
                                                      Tuesday: <span 
                                                        className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                                        onClick={() => setShowTasksPopup(true)}
                                                      >
                                                        10 tasks completed
                                                      </span>
                                                    </span>
                                                  ) : part.includes('**8 tasks completed**') ? (
                                                    <span>
                                                      Wednesday: <span 
                                                        className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                                        onClick={() => setShowTasksPopup(true)}
                                                      >
                                                        8 tasks completed
                                                      </span>
                                                    </span>
                                                  ) : part.includes('**5 tasks**') ? (
                                                    <span>
                                                      High: 28% (<span 
                                                        className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                                        onClick={() => setShowTasksPopup(true)}
                                                      >
                                                        5 tasks
                                                      </span>)
                                                    </span>
                                                  ) : part.includes('**8 tasks**') ? (
                                                    <span>
                                                      Medium: 44% (<span 
                                                        className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                                        onClick={() => setShowTasksPopup(true)}
                                                      >
                                                        8 tasks
                                                      </span>)
                                                    </span>
                                                  ) : (
                                                    part.trim()
                                                  )}
                                                </div>
                                              ))}
                                            </div>
                                          ) : cell.includes('**10 tasks completed**') ? (
                                            <span>
                                              Tuesday: <span 
                                                className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                                onClick={() => setShowTasksPopup(true)}
                                              >
                                                10 tasks completed
                                              </span>
                                            </span>
                                          ) : cell.includes('**8 tasks completed**') ? (
                                            <span>
                                              Wednesday: <span 
                                                className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                                onClick={() => setShowTasksPopup(true)}
                                              >
                                                8 tasks completed
                                              </span>
                                            </span>
                                          ) : cell.includes('**5 tasks**') ? (
                                            <span>
                                              High: 28% (<span 
                                                className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                                onClick={() => setShowTasksPopup(true)}
                                              >
                                                5 tasks
                                              </span>)
                                            </span>
                                          ) : cell.includes('**8 tasks**') ? (
                                            <span>
                                              Medium: 44% (<span 
                                                className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                                onClick={() => setShowTasksPopup(true)}
                                              >
                                                8 tasks
                                              </span>)
                                            </span>
                                          ) : (
                                            cell.trim()
                                          )}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          );
                          inTable = false;
                        }
                        continue;
                      }

                      // Regular line processing
                      if (line.startsWith('✅ SUCCESS:')) {
                        elements.push(
                          <div key={i} className="font-semibold text-green-700 mb-3 text-xl">
                            {line}
                          </div>
                        );
                      } else if (line.startsWith('📋 **') && line.includes(':**')) {
                        elements.push(
                          <div key={i} className="font-semibold text-green-800 mt-3 mb-2">
                            {line.replace(/\*\*/g, '')}
                          </div>
                        );
                      } else if (line.startsWith('• **') && line.includes(':**')) {
                        const [label, ...valueParts] = line.split(':**');
                        const value = valueParts.join(':**');
                        
                        elements.push(
                          <div key={i} className="ml-4 mb-1">
                            <span className="font-medium text-green-800">{label.replace('• **', '• ')}</span>
                            <span className="font-semibold">
                              {value.includes('4 key milestones identified') ? (
                                <span>
                                  {' '}
                                  <span 
                                    className="text-blue-600 underline cursor-pointer hover:text-blue-800"
                                    onClick={() => setShowMilestonesPopup(true)}
                                  >
                                    4 key milestones identified
                                  </span>
                                </span>
                              ) : value.includes('12 relevant resources allocated') ? (
                                <span>
                                  {' '}
                                  <span 
                                    className="text-blue-600 underline cursor-pointer hover:text-blue-800"
                                    onClick={() => setShowResourcesPopup(true)}
                                  >
                                    12 relevant resources allocated
                                  </span>
                                </span>
                              ) : value.includes('8 comprehensive topics created') ? (
                                <span>
                                  {' '}
                                  <span 
                                    className="text-blue-600 underline cursor-pointer hover:text-blue-800"
                                    onClick={() => setShowTopicsPopup(true)}
                                  >
                                    8 comprehensive topics created
                                  </span>
                                </span>
                              ) : (
                                value
                              )}
                            </span>
                          </div>
                        );
                      } else if (line.trim() === '') {
                        elements.push(<br key={i} />);
                      } else if (line.includes('2 critical milestones') || line.includes('5 non-critical milestones') || line.includes('5 other tasks')) {
                        // Make numbers clickable - handles multiple clickable elements in same line
                        let processedLine = line;
                        
                        // Replace "2 critical milestones" if present
                        if (line.includes('2 critical milestones')) {
                          processedLine = processedLine.replace(
                            '2 critical milestones',
                            '<clickable-critical>2 critical milestones</clickable-critical>'
                          );
                        }
                        
                        // Replace "5 non-critical milestones rescheduled" first (more specific match)
                        if (line.includes('5 non-critical milestones rescheduled')) {
                          processedLine = processedLine.replace(
                            '5 non-critical milestones rescheduled',
                            '<clickable-tasks>5 non-critical milestones rescheduled</clickable-tasks>'
                          );
                        }
                        // Replace "5 non-critical milestones" if present (and not already replaced above)
                        else if (line.includes('5 non-critical milestones')) {
                          processedLine = processedLine.replace(
                            '5 non-critical milestones',
                            '<clickable-tasks>5 non-critical milestones</clickable-tasks>'
                          );
                        }
                        
                        // Replace "5 other tasks have been distributed" first (more specific match)
                        if (line.includes('5 other tasks have been distributed')) {
                          processedLine = processedLine.replace(
                            '5 other tasks have been distributed',
                            '<clickable-tasks>5 other tasks have been distributed</clickable-tasks>'
                          );
                        }
                        // Replace "5 other tasks" if present (and not already replaced above)
                        else if (line.includes('5 other tasks')) {
                          processedLine = processedLine.replace(
                            '5 other tasks',
                            '<clickable-tasks>5 other tasks</clickable-tasks>'
                          );
                        }
                        
                        // Split on the clickable markers
                        const parts = processedLine.split(/(<clickable-(?:critical|tasks)>.*?<\/clickable-(?:critical|tasks)>)/);
                        
                        elements.push(
                          <p key={i} className={line.startsWith('Your marketing') || line.startsWith('Your schedule') ? 'mt-3 text-green-700' : ''}>
                            {parts.map((part, index) => {
                              if (part.startsWith('<clickable-critical>') && part.endsWith('</clickable-critical>')) {
                                const clickableText = part.replace('<clickable-critical>', '').replace('</clickable-critical>', '');
                                return (
                                  <span 
                                    key={index}
                                    className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                    onClick={() => setShowCriticalMilestonesPopup(true)}
                                  >
                                    {clickableText}
                                  </span>
                                );
                              } else if (part.startsWith('<clickable-tasks>') && part.endsWith('</clickable-tasks>')) {
                                const clickableText = part.replace('<clickable-tasks>', '').replace('</clickable-tasks>', '');
                                return (
                                  <span 
                                    key={index}
                                    className="text-blue-600 underline cursor-pointer hover:text-blue-800 font-semibold"
                                    onClick={() => setShowRescheduledTasksPopup(true)}
                                  >
                                    {clickableText}
                                  </span>
                                );
                              }
                              return part;
                            })}
                          </p>
                        );

                      } else {
                        elements.push(
                          <p key={i} className={line.startsWith('Your marketing') || line.startsWith('Your schedule') ? 'mt-3 text-green-700' : ''}>
                            {line}
                          </p>
                        );
                      }
                    }

                    return elements;
                  })()}
                </div>
                <p className="text-sm mt-3 text-gray-500">
                  {message.timestamp}
                </p>
              </div>
            </div>
            );
          })}
          
          {/* Loading indicator */}
          {isLoading && (
            <div className="flex justify-center mr-8">
              <div className="max-w-2xl xl:max-w-3xl text-gray-900 rounded-lg rounded-bl-sm px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <div className="text-blue-600 text-sm">
                    {currentLoadingStep > 0 && pendingRescheduleAnalysis ? (
                      <div className="space-y-1">
                        <div className="font-medium">Analyzing your schedule...</div>
                        <div className="text-xs">{rescheduleAnalysisSteps[currentLoadingStep - 1]}</div>
                        <div className="w-32 bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${(currentLoadingStep / rescheduleAnalysisSteps.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ) : currentLoadingStep > 0 && pendingReschedule ? (
                      <div className="space-y-1">
                        <div className="font-medium">Rescheduling your tasks...</div>
                        <div className="text-xs">{rescheduleSteps[currentLoadingStep - 1]}</div>
                        <div className="w-32 bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${(currentLoadingStep / rescheduleSteps.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ) : currentLoadingStep > 0 && pendingAnalytics ? (
                      <div className="space-y-1">
                        <div className="font-medium">Analyzing your tasks...</div>
                        <div className="text-xs">{analyzeTasksSteps[currentLoadingStep - 1]}</div>
                        <div className="w-32 bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${(currentLoadingStep / analyzeTasksSteps.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ) : currentLoadingStep > 0 && currentLoadingStep <= loadingSteps.length ? (
                      <div className="space-y-1">
                        <div className="font-medium">Processing your task...</div>
                        <div className="text-xs">{loadingSteps[currentLoadingStep - 1]}</div>
                        <div className="w-32 bg-gray-200 rounded-full h-1.5">
                          <div 
                            className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                            style={{ width: `${(currentLoadingStep / loadingSteps.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ) : (
                      'AI is thinking...'
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4 flex-shrink-0">
        {/* Use Case Selector */}
        <div className="mb-4">
          <div className="relative" ref={useCaseDropdownRef}>
            <button
              onClick={() => setShowUseCases(!showUseCases)}
              className="flex items-center gap-2 px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-700 transition-colors"
            >
              <span className="material-icons-outlined text-sm">auto_awesome</span>
              <span>Examples</span>
              <span className={`material-icons-outlined text-sm transition-transform ${
                showUseCases ? 'rotate-180' : ''
              }`}>expand_more</span>
            </button>
            
            {showUseCases && (
              <div className="absolute bottom-full left-0 mb-2 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                <div className="p-2">
                  <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 px-2">
                    Common Use Cases
                  </div>
                  <div className="space-y-1">
                    {useCases.map((useCase) => (
                      <button
                        key={useCase.id}
                        onClick={() => handleUseCaseSelect(useCase)}
                        className="w-full text-left px-3 py-3 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <span className="material-icons-outlined text-blue-600 text-lg">
                            {useCase.icon}
                          </span>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">{useCase.title}</div>
                            <div className="text-xs text-gray-500 mt-1">{useCase.description}</div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Selected Use Case Display */}
        {selectedUseCase && (
          <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-icons-outlined text-blue-600 text-sm">
                {selectedUseCase.icon}
              </span>
              <span className="text-sm font-medium text-blue-900">{selectedUseCase.title}</span>
              <button
                onClick={() => setSelectedUseCase(null)}
                className="ml-auto text-blue-600 hover:text-blue-800"
              >
                <span className="material-icons-outlined text-sm">close</span>
              </button>
            </div>
            <p className="text-xs text-blue-700">{selectedUseCase.description}</p>
          </div>
        )}

        {/* Message Input */}
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
              rows={3}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
          <button
            onClick={handleVoiceClick}
            className="px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center gap-2"
            title="Voice input"
          >
            <span className="material-icons-outlined text-sm">mic</span>
          </button>
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors flex items-center gap-2"
          >
            <span className="material-icons-outlined text-sm">send</span>
            <span>Send</span>
          </button>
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
                    mic
                  </span>
                </div>
                
                <h2 className="text-3xl font-light">
                  {isListening ? 'Listening...' : 'Speak with AI Assistant'}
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

      {/* Popup Components */}
      {showMilestonesPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">4 Key Milestones</h3>
              <button
                onClick={() => setShowMilestonesPopup(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-3">
              {milestonesData.map((milestone, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4 py-2">
                  <h4 className="font-semibold text-gray-800">{milestone.title}</h4>
                  <p className="text-gray-600 text-sm">{milestone.description}</p>
                  <div className="flex justify-between mt-2 text-xs text-gray-500">
                    <span>Due: {milestone.dueDate}</span>
                    <span className={`px-2 py-1 rounded ${
                      milestone.priority === 'High' ? 'bg-red-100 text-red-800' :
                      milestone.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {milestone.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showResourcesPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">12 Relevant Resources</h3>
              <button
                onClick={() => setShowResourcesPopup(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {resourcesData.map((resource, index) => (
                <div key={index} className="border border-gray-200 rounded p-3 hover:bg-gray-50">
                  <h4 className="font-semibold text-gray-800">{resource.title}</h4>
                  <p className="text-gray-600 text-sm">{resource.description}</p>
                  <div className="flex justify-between mt-2">
                    <span className={`text-xs px-2 py-1 rounded ${
                      resource.type === 'Tool' ? 'bg-blue-100 text-blue-800' :
                      resource.type === 'Document' ? 'bg-green-100 text-green-800' :
                      resource.type === 'Template' ? 'bg-purple-100 text-purple-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {resource.type}
                    </span>
                    <span className="text-xs text-gray-500">{resource.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showTopicsPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">8 Comprehensive Topics</h3>
              <button
                onClick={() => setShowTopicsPopup(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="space-y-3">
              {topicsData.map((topic, index) => (
                <div key={index} className="border border-gray-200 rounded p-3 hover:bg-gray-50">
                  <div className="mb-2">
                    <h4 className="font-semibold text-gray-800">{topic.title}</h4>
                  </div>
                  <p className="text-gray-600 text-sm">{topic.description}</p>
                  <div className="flex justify-between mt-2 text-xs text-gray-500">
                    <span>Difficulty: {topic.difficulty}</span>
                    <span>Est. Time: {topic.estimatedTime}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showTasksPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Current Tasks Overview</h3>
              <button
                onClick={() => setShowTasksPopup(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-800">Task</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-800">Priority</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-800">Status</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-800">Due Date</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-800">Assignee</th>
                  </tr>
                </thead>
                <tbody>
                  {tasksData.map((task, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-3 py-2">
                        <div className="font-medium text-gray-800">{task.title}</div>
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          task.priority === 'High' ? 'bg-red-100 text-red-800' :
                          task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          task.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          task.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {task.status}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-gray-600">
                        {task.dueDate}
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-gray-600">
                        {task.assignee}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showCriticalMilestonesPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Critical Milestones (Wednesday Only)</h3>
              <button
                onClick={() => setShowCriticalMilestonesPopup(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-red-50">
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-red-800">Milestone</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-red-800">Priority</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-red-800">Status</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-red-800">Due Date</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-red-800">Assignee</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-red-800">Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {criticalMilestonesData.map((milestone, index) => (
                    <tr key={index} className="hover:bg-red-25">
                      <td className="border border-gray-300 px-3 py-2">
                        <div className="font-medium text-gray-800">{milestone.title}</div>
                        <div className="text-sm text-gray-600 mt-1">{milestone.description}</div>
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        <span className="px-2 py-1 rounded text-xs bg-red-100 text-red-800 font-semibold">
                          {milestone.priority}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                          {milestone.status}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-gray-600 font-medium">
                        {milestone.dueDate}
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-gray-600">
                        {milestone.assignee}
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 font-semibold">
                        {milestone.estimatedHours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showRescheduledTasksPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-5xl w-full mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Rescheduled Tasks Overview</h3>
              <button
                onClick={() => setShowRescheduledTasksPopup(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-blue-50">
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-800">Task</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-800">Original Date</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-800">New Date</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-800">Reason</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-800">Priority</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-800">Assignee</th>
                    <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-blue-800">Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {rescheduledTasksData.map((task, index) => (
                    <tr key={index} className="hover:bg-blue-25">
                      <td className="border border-gray-300 px-3 py-2">
                        <div className="font-medium text-gray-800">{task.title}</div>
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-red-600 line-through">
                        {task.originalDate}
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-green-600 font-semibold">
                        {task.newDate}
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-gray-600">
                        {task.reason}
                      </td>
                      <td className="border border-gray-300 px-3 py-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          task.priority === 'High' ? 'bg-red-100 text-red-800' :
                          task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-gray-600">
                        {task.assignee}
                      </td>
                      <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 font-semibold">
                        {task.estimatedHours}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIAgent;