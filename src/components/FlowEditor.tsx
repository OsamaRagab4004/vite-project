import React, { useState, useCallback, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  Connection,
  NodeTypes,
  Position,
  MarkerType,
  Handle,
} from 'reactflow';
import 'reactflow/dist/style.css';

// Custom Node Components
const StartNode = ({ data }: { data: any }) => (
  <div style={{
    padding: '12px 16px',
    backgroundColor: '#10b981',
    color: 'white',
    borderRadius: '8px',
    border: '2px solid #059669',
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '120px',
    textAlign: 'center',
    position: 'relative'
  }}>
    <Handle
      type="source"
      position={Position.Right}
      style={{
        background: '#059669',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <div>🚀 {data.label}</div>
  </div>
);

const ProcessNode = ({ data }: { data: any }) => (
  <div style={{
    padding: '12px 16px',
    backgroundColor: '#3b82f6',
    color: 'white',
    borderRadius: '8px',
    border: '2px solid #2563eb',
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '140px',
    textAlign: 'center',
    position: 'relative'
  }}>
    <Handle
      type="target"
      position={Position.Left}
      style={{
        background: '#2563eb',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <Handle
      type="source"
      position={Position.Right}
      style={{
        background: '#2563eb',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <div>⚙️ {data.label}</div>
  </div>
);

const ConditionNode = ({ data }: { data: any }) => (
  <div style={{
    padding: '12px 16px',
    backgroundColor: '#f59e0b',
    color: 'white',
    borderRadius: '8px',
    border: '2px solid #d97706',
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '140px',
    textAlign: 'center',
    position: 'relative'
  }}>
    <Handle
      type="target"
      position={Position.Left}
      style={{
        background: '#d97706',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <Handle
      type="source"
      position={Position.Right}
      style={{
        background: '#d97706',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <div>🔀 {data.label}</div>
  </div>
);

const EndNode = ({ data }: { data: any }) => (
  <div style={{
    padding: '12px 16px',
    backgroundColor: '#ef4444',
    color: 'white',
    borderRadius: '8px',
    border: '2px solid #dc2626',
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '120px',
    textAlign: 'center',
    position: 'relative'
  }}>
    <Handle
      type="target"
      position={Position.Left}
      style={{
        background: '#dc2626',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <div>🏁 {data.label}</div>
  </div>
);

const DataNode = ({ data }: { data: any }) => (
  <div style={{
    padding: '12px 16px',
    backgroundColor: '#8b5cf6',
    color: 'white',
    borderRadius: '8px',
    border: '2px solid #7c3aed',
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '140px',
    textAlign: 'center',
    position: 'relative'
  }}>
    <Handle
      type="target"
      position={Position.Left}
      style={{
        background: '#7c3aed',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <Handle
      type="source"
      position={Position.Right}
      style={{
        background: '#7c3aed',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <div>📊 {data.label}</div>
  </div>
);

const ActionNode = ({ data }: { data: any }) => (
  <div style={{
    padding: '12px 16px',
    backgroundColor: '#06b6d4',
    color: 'white',
    borderRadius: '8px',
    border: '2px solid #0891b2',
    fontSize: '14px',
    fontWeight: '500',
    minWidth: '140px',
    textAlign: 'center',
    position: 'relative'
  }}>
    <Handle
      type="target"
      position={Position.Left}
      style={{
        background: '#0891b2',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <Handle
      type="source"
      position={Position.Right}
      style={{
        background: '#0891b2',
        border: '2px solid #ffffff',
        width: '12px',
        height: '12px'
      }}
    />
    <div>🔥 {data.label}</div>
  </div>
);

// Predefined node templates
const nodeTemplates = [
  // Flow Control
  {
    type: 'start',
    label: 'Start',
    icon: '🚀',
    category: 'Flow Control',
    description: 'Entry point of the flow'
  },
  {
    type: 'condition',
    label: 'Define Settings',
    icon: '🔀',
    category: 'Flow Control',
    description: 'Configure settings and parameters before proceeding to different learning options'
  },
  {
    type: 'end',
    label: 'End',
    icon: '🏁',
    category: 'Flow Control',
    description: 'Termination point of the flow'
  },

  // Content Extraction & Processing
  {
    type: 'process',
    label: 'YouTube Content Extractor',
    icon: '🎥',
    category: 'Content Extraction',
    description: 'Fetch content from a YouTube video (title, transcript, summary) and convert it into learning milestones or notes for easy studying'
  },
  {
    type: 'action',
    label: 'PDF Parser',
    icon: '📄',
    category: 'Content Extraction',
    description: 'Extract text, images, and structured data from uploaded PDF study materials and convert them into milestones or topics'
  },
  {
    type: 'process',
    label: 'Content Rewriter',
    icon: '✏️',
    category: 'Content Processing',
    description: 'Rewrite fetched or imported content into simpler, clearer, or more technical language — based on the learner\'s chosen level'
  },

  // Learning Content Generation
  {
    type: 'process',
    label: 'Milestone Generator',
    icon: '🎯',
    category: 'Learning Tools',
    description: 'Automatically break long-form content into structured milestones (topics, lessons, or steps) to support progressive learning'
  },
  {
    type: 'process',
    label: 'Divide into Milestones',
    icon: '📋',
    category: 'Learning Tools',
    description: 'Break down complex topics into smaller, manageable learning milestones'
  },
  {
    type: 'process',
    label: 'Plan Milestones',
    icon: '🗓️',
    category: 'Learning Tools',
    description: 'Create a structured timeline and sequence for milestone completion'
  },
  {
    type: 'process',
    label: 'Mind Map Creator',
    icon: '🧠',
    category: 'Learning Tools',
    description: 'Visualize each topic or milestone as a connected mind map, helping learners understand relationships between concepts'
  },
  {
    type: 'process',
    label: 'Topic Generator',
    icon: '🗃️',
    category: 'Learning Tools',
    description: 'Automatically create topics from text or milestones, ready for spaced repetition or quiz-based review'
  },
  {
    type: 'process',
    label: 'Quiz Creator',
    icon: '❓',
    category: 'Learning Tools',
    description: 'Generate quiz questions (MCQs, True/False, or short answers) from milestones or topics to test comprehension'
  },

  // Organization & Management
  {
    type: 'data',
    label: 'Subject Organizer',
    icon: '📚',
    category: 'Organization',
    description: 'Store milestones, notes, and mind maps under structured subjects (like "Biology," "Computer Science," etc.) for easy retrieval and review'
  },
  {
    type: 'action',
    label: 'Review Session Planner',
    icon: '⏰',
    category: 'Organization',
    description: 'Set custom review times for topics or milestones to reinforce memory using spaced repetition'
  },

  // Smart Features & AI
  {
    type: 'action',
    label: 'Smart Reminder',
    icon: '🔔',
    category: 'Smart Features',
    description: 'Send reminders for upcoming review sessions, missed topics, or uncompleted flows using smart scheduling'
  },
  {
    type: 'action',
    label: 'Topic Recommendation Engine',
    icon: '💡',
    category: 'Smart Features',
    description: 'Suggest new topics or YouTube videos based on previously studied subjects or weak areas'
  },

  // General Processing & Data
  {
    type: 'process',
    label: 'Process Data',
    icon: '⚙️',
    category: 'Processing',
    description: 'Transform or manipulate data'
  },
  {
    type: 'data',
    label: 'Database',
    icon: '📊',
    category: 'Data',
    description: 'Store or retrieve data'
  },
  {
    type: 'action',
    label: 'API Call',
    icon: '🔥',
    category: 'Action',
    description: 'Make external API requests'
  }
];

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'start',
    position: { x: 250, y: 50 },
    data: { label: 'Start Flow' },
    sourcePosition: Position.Right,
  },
  {
    id: '2',
    type: 'process',
    position: { x: 450, y: 50 },
    data: { label: 'Process Data' },
    sourcePosition: Position.Right,
    targetPosition: Position.Left,
  },
];

const initialEdges: Edge[] = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    animated: true,
    style: { stroke: '#3b82f6', strokeWidth: 2 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#3b82f6',
    },
  },
];

// Saved flows data
const savedFlows = {
  myFlows: [
    {
      id: 'flow-1',
      name: 'YouTube Learning Flow',
      description: 'Complete learning workflow from YouTube video to organized knowledge',
      nodes: [
        {
          id: '1',
          type: 'start',
          position: { x: 100, y: 200 },
          data: { label: 'Start' }
        },
        {
          id: '2',
          type: 'process',
          position: { x: 350, y: 200 },
          data: { label: 'YouTube Content Extractor' }
        },
        {
          id: '3',
          type: 'process',
          position: { x: 600, y: 200 },
          data: { label: 'Milestone Generator' }
        },
        {
          id: '4',
          type: 'process',
          position: { x: 850, y: 120 },
          data: { label: 'Topic Generator' }
        },
        {
          id: '5',
          type: 'process',
          position: { x: 850, y: 280 },
          data: { label: 'Mind Map Creator' }
        },
        {
          id: '6',
          type: 'data',
          position: { x: 1100, y: 200 },
          data: { label: 'Subject Organizer' }
        },
        {
          id: '7',
          type: 'action',
          position: { x: 1350, y: 200 },
          data: { label: 'Review Session Planner' }
        },
        {
          id: '8',
          type: 'end',
          position: { x: 1600, y: 200 },
          data: { label: 'End' }
        }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e3-4', source: '3', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-6', source: '4', target: '6' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e6-7', source: '6', target: '7' },
        { id: 'e7-8', source: '7', target: '8' }
      ]
    },
    {
      id: 'flow-2',
      name: 'PDF Study Assistant',
      description: 'Extract and process PDF documents into study materials',
      nodes: [
        {
          id: '1',
          type: 'start',
          position: { x: 100, y: 200 },
          data: { label: 'Start' }
        },
        {
          id: '2',
          type: 'action',
          position: { x: 350, y: 200 },
          data: { label: 'PDF Parser' }
        },
        {
          id: '3',
          type: 'process',
          position: { x: 600, y: 200 },
          data: { label: 'Divide into Milestones' }
        },
        {
          id: '4',
          type: 'process',
          position: { x: 850, y: 120 },
          data: { label: 'Quiz Creator' }
        },
        {
          id: '5',
          type: 'data',
          position: { x: 850, y: 280 },
          data: { label: 'Subject Organizer' }
        },
        {
          id: '6',
          type: 'action',
          position: { x: 1100, y: 200 },
          data: { label: 'Smart Reminder' }
        },
        {
          id: '7',
          type: 'end',
          position: { x: 1350, y: 200 },
          data: { label: 'End' }
        }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e3-4', source: '3', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-6', source: '4', target: '6' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e6-7', source: '6', target: '7' }
      ]
    },
    {
      id: 'flow-3',
      name: 'Quick Learning Session',
      description: 'Simple flow for processing any content into study materials',
      nodes: [
        {
          id: '1',
          type: 'start',
          position: { x: 100, y: 200 },
          data: { label: 'Start' }
        },
        {
          id: '2',
          type: 'process',
          position: { x: 350, y: 200 },
          data: { label: 'Content Rewriter' }
        },
        {
          id: '3',
          type: 'process',
          position: { x: 600, y: 200 },
          data: { label: 'Plan Milestones' }
        },
        {
          id: '4',
          type: 'process',
          position: { x: 850, y: 120 },
          data: { label: 'Flashcard Generator' }
        },
        {
          id: '5',
          type: 'process',
          position: { x: 850, y: 280 },
          data: { label: 'Mind Map Creator' }
        },
        {
          id: '6',
          type: 'end',
          position: { x: 1100, y: 200 },
          data: { label: 'End' }
        }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e3-4', source: '3', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-6', source: '4', target: '6' },
        { id: 'e5-6', source: '5', target: '6' }
      ]
    }
  ],
  sharedFlows: [
    {
      id: 'shared-1',
      name: 'Complete Study Pipeline',
      description: 'Comprehensive learning workflow from content extraction to review',
      author: 'EduTeam',
      nodes: [
        {
          id: '1',
          type: 'start',
          position: { x: 100, y: 200 },
          data: { label: 'Start' }
        },
        {
          id: '2',
          type: 'process',
          position: { x: 350, y: 200 },
          data: { label: 'YouTube Content Extractor' }
        },
        {
          id: '3',
          type: 'process',
          position: { x: 600, y: 200 },
          data: { label: 'Plan Milestones' }
        },
        {
          id: '4',
          type: 'process',
          position: { x: 850, y: 120 },
          data: { label: 'Flashcard Generator' }
        },
        {
          id: '5',
          type: 'process',
          position: { x: 850, y: 280 },
          data: { label: 'Quiz Creator' }
        },
        {
          id: '6',
          type: 'action',
          position: { x: 1100, y: 200 },
          data: { label: 'Topic Recommendation Engine' }
        },
        {
          id: '7',
          type: 'end',
          position: { x: 1350, y: 200 },
          data: { label: 'End' }
        }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e3-4', source: '3', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-6', source: '4', target: '6' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e6-7', source: '6', target: '7' }
      ]
    },
    {
      id: 'shared-2',
      name: 'Smart Review System',
      description: 'Automated system for spaced repetition and adaptive learning',
      author: 'AITeam',
      nodes: [
        {
          id: '1',
          type: 'start',
          position: { x: 100, y: 200 },
          data: { label: 'Start' }
        },
        {
          id: '2',
          type: 'data',
          position: { x: 350, y: 200 },
          data: { label: 'Database' }
        },
        {
          id: '3',
          type: 'process',
          position: { x: 600, y: 200 },
          data: { label: 'Process Data' }
        },
        {
          id: '4',
          type: 'action',
          position: { x: 850, y: 120 },
          data: { label: 'Smart Reminder' }
        },
        {
          id: '5',
          type: 'action',
          position: { x: 850, y: 280 },
          data: { label: 'Review Session Planner' }
        },
        {
          id: '6',
          type: 'action',
          position: { x: 1100, y: 200 },
          data: { label: 'Topic Recommendation Engine' }
        },
        {
          id: '7',
          type: 'end',
          position: { x: 1350, y: 200 },
          data: { label: 'End' }
        }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e3-4', source: '3', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-6', source: '4', target: '6' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e6-7', source: '6', target: '7' }
      ]
    },
    {
      id: 'shared-3',
      name: 'Content Processing Hub',
      description: 'Multi-source content extraction and processing for learning',
      author: 'ContentTeam',
      nodes: [
        {
          id: '1',
          type: 'start',
          position: { x: 100, y: 200 },
          data: { label: 'Start' }
        },
        {
          id: '2',
          type: 'process',
          position: { x: 350, y: 200 },
          data: { label: 'Content Rewriter' }
        },
        {
          id: '3',
          type: 'process',
          position: { x: 600, y: 120 },
          data: { label: 'YouTube Content Extractor' }
        },
        {
          id: '4',
          type: 'action',
          position: { x: 600, y: 280 },
          data: { label: 'PDF Parser' }
        },
        {
          id: '5',
          type: 'process',
          position: { x: 850, y: 200 },
          data: { label: 'Milestone Generator' }
        },
        {
          id: '6',
          type: 'data',
          position: { x: 1100, y: 200 },
          data: { label: 'Subject Organizer' }
        },
        {
          id: '7',
          type: 'end',
          position: { x: 1350, y: 200 },
          data: { label: 'End' }
        }
      ],
      edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3' },
        { id: 'e2-4', source: '2', target: '4' },
        { id: 'e3-5', source: '3', target: '5' },
        { id: 'e4-5', source: '4', target: '5' },
        { id: 'e5-6', source: '5', target: '6' },
        { id: 'e6-7', source: '6', target: '7' }
      ]
    }
  ]
};

const FlowEditor: React.FC = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [nodeIdCounter, setNodeIdCounter] = useState(3);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [showNodeSettings, setShowNodeSettings] = useState(false);
  const [activeTab, setActiveTab] = useState<'templates' | 'myFlows' | 'sharedFlows'>('templates');
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionStatus, setExecutionStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');
  const [executionMessage, setExecutionMessage] = useState('');
  const [showExecutionForm, setShowExecutionForm] = useState(false);
  const [executionInputs, setExecutionInputs] = useState<Record<string, any>>({});
  const [nodeSettings, setNodeSettings] = useState({
    label: '',
    description: '',
    timeout: '',
    retries: '',
    condition: '',
    // PDF Parser specific settings
    allowedFileTypes: 'pdf',
    maxFileSize: '10',
    extractImages: true,
    // YouTube Content Extractor settings
    videoUrl: '',
    extractTranscript: true,
    extractComments: false,
    // Content Rewriter settings
    rewriteLevel: 'simple',
    targetAudience: 'student',
    // Quiz Creator settings
    questionTypes: 'mcq,trueFalse',
    questionCount: '10',
    difficulty: 'medium',
    // Mind Map Creator settings
    maxDepth: '3',
    includeImages: true,
    layout: 'hierarchical',
    // Review Session Planner settings
    sessionDuration: '30',
    reminderEnabled: true,
    spacedRepetition: true,
    // Smart Reminder settings
    reminderTime: '09:00',
    frequency: 'daily',
    // API Call settings
    apiUrl: '',
    method: 'GET',
    headers: '{}',
    // Database settings
    connectionString: '',
    tableName: '',
    operation: 'select',
    // File handling
    pdfFile: ''
  });

  const nodeTypes: NodeTypes = useMemo(
    () => ({
      start: StartNode,
      process: ProcessNode,
      condition: ConditionNode,
      end: EndNode,
      data: DataNode,
      action: ActionNode,
    }),
    []
  );

  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge = {
        ...params,
        animated: true,
        style: { stroke: '#3b82f6', strokeWidth: 2 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: '#3b82f6',
        },
      };
      setEdges((eds) => addEdge(newEdge, eds));
    },
    [setEdges]
  );



  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setSelectedNode(node);
      setNodeSettings({
        label: node.data.label || '',
        description: node.data.description || '',
        timeout: node.data.timeout || '',
        retries: node.data.retries || '',
        condition: node.data.condition || '',
        // PDF Parser specific settings
        allowedFileTypes: node.data.allowedFileTypes || 'pdf',
        maxFileSize: node.data.maxFileSize || '10',
        extractImages: node.data.extractImages !== undefined ? node.data.extractImages : true,
        // YouTube Content Extractor settings
        videoUrl: node.data.videoUrl || '',
        extractTranscript: node.data.extractTranscript !== undefined ? node.data.extractTranscript : true,
        extractComments: node.data.extractComments !== undefined ? node.data.extractComments : false,
        // Content Rewriter settings
        rewriteLevel: node.data.rewriteLevel || 'simple',
        targetAudience: node.data.targetAudience || 'student',
        // Quiz Creator settings
        questionTypes: node.data.questionTypes || 'mcq,trueFalse',
        questionCount: node.data.questionCount || '10',
        difficulty: node.data.difficulty || 'medium',
        // Mind Map Creator settings
        maxDepth: node.data.maxDepth || '3',
        includeImages: node.data.includeImages !== undefined ? node.data.includeImages : true,
        layout: node.data.layout || 'hierarchical',
        // Review Session Planner settings
        sessionDuration: node.data.sessionDuration || '30',
        reminderEnabled: node.data.reminderEnabled !== undefined ? node.data.reminderEnabled : true,
        spacedRepetition: node.data.spacedRepetition !== undefined ? node.data.spacedRepetition : true,
        // Smart Reminder settings
        reminderTime: node.data.reminderTime || '09:00',
        frequency: node.data.frequency || 'daily',
        // API Call settings
        apiUrl: node.data.apiUrl || '',
        method: node.data.method || 'GET',
        headers: node.data.headers || '{}',
        // Database settings
        connectionString: node.data.connectionString || '',
        tableName: node.data.tableName || '',
        operation: node.data.operation || 'select',
        // File handling
        pdfFile: node.data.pdfFile || ''
      });
      setShowNodeSettings(true);
    },
    [setSelectedNode, setNodeSettings, setShowNodeSettings]
  );

  const saveNodeSettings = useCallback(() => {
    if (selectedNode) {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === selectedNode.id
            ? {
                ...node,
                data: {
                  ...node.data,
                  ...nodeSettings
                }
              }
            : node
        )
      );
      setShowNodeSettings(false);
      setSelectedNode(null);
    }
  }, [selectedNode, nodeSettings, setNodes, setShowNodeSettings, setSelectedNode]);

  const deleteNode = useCallback(() => {
    if (selectedNode) {
      // Remove the node
      setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id));
      // Remove all edges connected to this node
      setEdges((eds) => eds.filter((edge) => edge.source !== selectedNode.id && edge.target !== selectedNode.id));
      setShowNodeSettings(false);
      setSelectedNode(null);
    }
  }, [selectedNode, setNodes, setEdges, setShowNodeSettings, setSelectedNode]);

  // Render component-specific settings based on node label
  const renderComponentSpecificSettings = () => {
    if (!selectedNode) return null;

    const label = selectedNode.data.label;

    // PDF Parser Settings
    if (label === 'PDF Parser') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              📄 Upload PDF File
            </label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setNodeSettings({ ...nodeSettings, pdfFile: file.name });
                }
              }}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Max File Size (MB)
            </label>
            <input
              type="number"
              value={nodeSettings.maxFileSize}
              onChange={(e) => setNodeSettings({ ...nodeSettings, maxFileSize: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              placeholder="10"
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={nodeSettings.extractImages}
                onChange={(e) => setNodeSettings({ ...nodeSettings, extractImages: e.target.checked })}
                style={{ marginRight: '8px' }}
              />
              Extract Images from PDF
            </label>
          </div>
        </>
      );
    }

    // YouTube Content Extractor Settings
    if (label === 'YouTube Content Extractor') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              🎥 YouTube Video URL
            </label>
            <input
              type="url"
              value={nodeSettings.videoUrl}
              onChange={(e) => setNodeSettings({ ...nodeSettings, videoUrl: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              placeholder="https://www.youtube.com/watch?v=..."
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={nodeSettings.extractTranscript}
                onChange={(e) => setNodeSettings({ ...nodeSettings, extractTranscript: e.target.checked })}
                style={{ marginRight: '8px' }}
              />
              Extract Video Transcript
            </label>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={nodeSettings.extractComments}
                onChange={(e) => setNodeSettings({ ...nodeSettings, extractComments: e.target.checked })}
                style={{ marginRight: '8px' }}
              />
              Extract Comments
            </label>
          </div>
        </>
      );
    }

    // Content Rewriter Settings
    if (label === 'Content Rewriter') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              ✏️ Rewrite Level
            </label>
            <select
              value={nodeSettings.rewriteLevel}
              onChange={(e) => setNodeSettings({ ...nodeSettings, rewriteLevel: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            >
              <option value="simple">Simple Language</option>
              <option value="technical">Technical Language</option>
              <option value="academic">Academic Language</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Target Audience
            </label>
            <select
              value={nodeSettings.targetAudience}
              onChange={(e) => setNodeSettings({ ...nodeSettings, targetAudience: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            >
              <option value="student">Student</option>
              <option value="professional">Professional</option>
              <option value="general">General Audience</option>
            </select>
          </div>
        </>
      );
    }

    // Quiz Creator Settings
    if (label === 'Quiz Creator') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              ❓ Question Types
            </label>
            <select
              multiple
              value={nodeSettings.questionTypes.split(',')}
              onChange={(e) => {
                const values = Array.from(e.target.selectedOptions, option => option.value);
                setNodeSettings({ ...nodeSettings, questionTypes: values.join(',') });
              }}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box',
                minHeight: '80px'
              }}
            >
              <option value="mcq">Multiple Choice</option>
              <option value="trueFalse">True/False</option>
              <option value="shortAnswer">Short Answer</option>
              <option value="essay">Essay Questions</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Number of Questions
            </label>
            <input
              type="number"
              value={nodeSettings.questionCount}
              onChange={(e) => setNodeSettings({ ...nodeSettings, questionCount: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              placeholder="10"
              min="1"
              max="50"
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Difficulty Level
            </label>
            <select
              value={nodeSettings.difficulty}
              onChange={(e) => setNodeSettings({ ...nodeSettings, difficulty: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </>
      );
    }

    // Mind Map Creator Settings
    if (label === 'Mind Map Creator') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              🧠 Maximum Depth Levels
            </label>
            <input
              type="number"
              value={nodeSettings.maxDepth}
              onChange={(e) => setNodeSettings({ ...nodeSettings, maxDepth: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              placeholder="3"
              min="1"
              max="10"
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Layout Style
            </label>
            <select
              value={nodeSettings.layout}
              onChange={(e) => setNodeSettings({ ...nodeSettings, layout: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            >
              <option value="hierarchical">Hierarchical</option>
              <option value="radial">Radial</option>
              <option value="organic">Organic</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={nodeSettings.includeImages}
                onChange={(e) => setNodeSettings({ ...nodeSettings, includeImages: e.target.checked })}
                style={{ marginRight: '8px' }}
              />
              Include Images in Mind Map
            </label>
          </div>
        </>
      );
    }

    // Review Session Planner Settings
    if (label === 'Review Session Planner') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              ⏰ Session Duration (minutes)
            </label>
            <input
              type="number"
              value={nodeSettings.sessionDuration}
              onChange={(e) => setNodeSettings({ ...nodeSettings, sessionDuration: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              placeholder="30"
              min="5"
              max="180"
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={nodeSettings.reminderEnabled}
                onChange={(e) => setNodeSettings({ ...nodeSettings, reminderEnabled: e.target.checked })}
                style={{ marginRight: '8px' }}
              />
              Enable Reminders
            </label>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              cursor: 'pointer'
            }}>
              <input
                type="checkbox"
                checked={nodeSettings.spacedRepetition}
                onChange={(e) => setNodeSettings({ ...nodeSettings, spacedRepetition: e.target.checked })}
                style={{ marginRight: '8px' }}
              />
              Use Spaced Repetition Algorithm
            </label>
          </div>
        </>
      );
    }

    // Smart Reminder Settings
    if (label === 'Smart Reminder') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              🔔 Reminder Time
            </label>
            <input
              type="time"
              value={nodeSettings.reminderTime}
              onChange={(e) => setNodeSettings({ ...nodeSettings, reminderTime: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Frequency
            </label>
            <select
              value={nodeSettings.frequency}
              onChange={(e) => setNodeSettings({ ...nodeSettings, frequency: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            >
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="biweekly">Bi-weekly</option>
              <option value="monthly">Monthly</option>
            </select>
          </div>
        </>
      );
    }

    // API Call Settings
    if (label === 'API Call') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              🔥 API URL
            </label>
            <input
              type="url"
              value={nodeSettings.apiUrl}
              onChange={(e) => setNodeSettings({ ...nodeSettings, apiUrl: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              placeholder="https://api.example.com/endpoint"
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              HTTP Method
            </label>
            <select
              value={nodeSettings.method}
              onChange={(e) => setNodeSettings({ ...nodeSettings, method: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Headers (JSON)
            </label>
            <textarea
              value={nodeSettings.headers}
              onChange={(e) => setNodeSettings({ ...nodeSettings, headers: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                minHeight: '60px',
                resize: 'vertical',
                boxSizing: 'border-box',
                fontFamily: 'monospace'
              }}
              placeholder='{"Content-Type": "application/json"}'
            />
          </div>
        </>
      );
    }

    // Database Settings
    if (label === 'Database') {
      return (
        <>
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              📊 Connection String
            </label>
            <input
              type="text"
              value={nodeSettings.connectionString}
              onChange={(e) => setNodeSettings({ ...nodeSettings, connectionString: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              placeholder="mongodb://localhost:27017/database"
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Table/Collection Name
            </label>
            <input
              type="text"
              value={nodeSettings.tableName}
              onChange={(e) => setNodeSettings({ ...nodeSettings, tableName: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
              placeholder="users"
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{
              display: 'block',
              fontSize: '14px',
              fontWeight: '500',
              color: '#374151',
              marginBottom: '4px'
            }}>
              Operation
            </label>
            <select
              value={nodeSettings.operation}
              onChange={(e) => setNodeSettings({ ...nodeSettings, operation: e.target.value })}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '14px',
                boxSizing: 'border-box'
              }}
            >
              <option value="select">Select</option>
              <option value="insert">Insert</option>
              <option value="update">Update</option>
              <option value="delete">Delete</option>
            </select>
          </div>
        </>
      );
    }

    return null;
  };

  const addNode = useCallback(
    (template: any) => {
      const newNode: Node = {
        id: nodeIdCounter.toString(),
        type: template.type,
        position: { x: Math.random() * 400 + 100, y: Math.random() * 300 + 100 },
        data: { label: template.label },
      };

      setNodes((nds) => [...nds, newNode]);
      setNodeIdCounter((prev) => prev + 1);
    },
    [nodeIdCounter, setNodes]
  );

  const loadFlow = useCallback(
    (flow: any) => {
      // Clear current flow
      setNodes([]);
      setEdges([]);
      
      // Load the saved flow with proper edge formatting
      const formattedEdges = flow.edges.map((edge: any) => ({
        ...edge,
        animated: true,
        style: { stroke: '#3b82f6', strokeWidth: 2 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: '#3b82f6',
        },
      }));
      
      setNodes(flow.nodes);
      setEdges(formattedEdges);
      
      // Update node counter to avoid ID conflicts
      const maxId = Math.max(...flow.nodes.map((node: any) => parseInt(node.id) || 0));
      setNodeIdCounter(maxId + 1);
    },
    [setNodes, setEdges]
  );

  // Function to determine required inputs based on flow nodes
  const getRequiredInputs = () => {
    const inputs: Record<string, any> = {};
    
    nodes.forEach(node => {
      const label = node.data.label;
      
      if (label === 'YouTube Content Extractor') {
        inputs.youtubeUrl = {
          type: 'url',
          label: 'YouTube Video URL',
          placeholder: 'https://www.youtube.com/watch?v=...',
          icon: '🎥',
          required: true,
          value: ''
        };
      }
      
      if (label === 'PDF Parser') {
        inputs.pdfFile = {
          type: 'file',
          label: 'PDF File',
          accept: '.pdf',
          icon: '📄',
          required: true,
          value: null
        };
      }
      
      if (label === 'Content Rewriter') {
        inputs.contentText = {
          type: 'textarea',
          label: 'Content to Rewrite',
          placeholder: 'Enter the text you want to rewrite...',
          icon: '✏️',
          required: true,
          value: ''
        };
      }
      
      if (label === 'Subject Organizer') {
        inputs.subjectName = {
          type: 'text',
          label: 'Subject Name',
          placeholder: 'e.g., Computer Science, Biology, Mathematics',
          icon: '📚',
          required: true,
          value: ''
        };
      }
      
      if (label === 'API Call') {
        inputs.apiData = {
          type: 'textarea',
          label: 'API Request Data (JSON)',
          placeholder: '{"key": "value"}',
          icon: '🔥',
          required: false,
          value: '{}'
        };
      }
    });
    
    return inputs;
  };

  const executeFlow = useCallback(async () => {
    if (nodes.length === 0) {
      setExecutionMessage('No nodes to execute');
      setExecutionStatus('error');
      return;
    }

    // Check if flow requires inputs
    const requiredInputs = getRequiredInputs();
    if (Object.keys(requiredInputs).length > 0) {
      setExecutionInputs(requiredInputs);
      setShowExecutionForm(true);
      return;
    }

    // If no inputs required, proceed with execution
    startFlowExecution();
  }, [nodes]);

  const startFlowExecution = useCallback(async () => {
    setIsExecuting(true);
    setExecutionStatus('running');
    setExecutionMessage('Executing flow...');

    try {
      // Simulate flow execution with realistic timing
      const startNodes = nodes.filter(node => node.type === 'start');
      if (startNodes.length === 0) {
        throw new Error('No start node found');
      }

      // Simulate processing each node
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        setExecutionMessage(`Executing: ${node.data.label}`);
        
        // Simulate different processing times based on node type
        const processingTime = node.type === 'condition' ? 1500 : 
                              node.type === 'data' ? 2000 : 
                              node.type === 'action' ? 2500 : 1000;
        
        await new Promise(resolve => setTimeout(resolve, processingTime));
        
        // Simulate potential errors (5% chance)
        if (Math.random() < 0.05) {
          throw new Error(`Error in node: ${node.data.label}`);
        }
      }

      // Success
      setExecutionStatus('success');
      setExecutionMessage(`Flow executed successfully! Processed ${nodes.length} nodes with provided inputs.`);
      
      // Auto-hide success message after 3 seconds
      setTimeout(() => {
        setExecutionStatus('idle');
        setExecutionMessage('');
      }, 3000);

    } catch (error) {
      setExecutionStatus('error');
      setExecutionMessage(error instanceof Error ? error.message : 'Flow execution failed');
      
      // Auto-hide error message after 5 seconds
      setTimeout(() => {
        setExecutionStatus('idle');
        setExecutionMessage('');
      }, 5000);
    } finally {
      setIsExecuting(false);
    }
  }, [nodes]);

  // Handle form submission and start execution
  const handleExecutionFormSubmit = () => {
    // Validate required inputs
    const requiredInputs = Object.keys(executionInputs).filter(
      key => executionInputs[key].required && !executionInputs[key].value
    );
    
    if (requiredInputs.length > 0) {
      setExecutionMessage(`Please fill in all required fields: ${requiredInputs.join(', ')}`);
      setExecutionStatus('error');
      return;
    }
    
    setShowExecutionForm(false);
    startFlowExecution();
  };

  const groupedTemplates = nodeTemplates.reduce((acc, template) => {
    if (!acc[template.category]) {
      acc[template.category] = [];
    }
    acc[template.category].push(template);
    return acc;
  }, {} as Record<string, typeof nodeTemplates>);

  return (
    <>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div style={{ 
        height: '100vh', 
        width: '100%',
        display: 'flex', 
        backgroundColor: '#f9fafb',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        padding: '16px',
        gap: '16px',
        overflow: 'hidden',
        margin: 0
      }}>
        {/* Node Palette Sidebar */}
      <div style={{
        width: '320px',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header - Fixed */}
        <div style={{ 
          padding: '20px', 
          borderBottom: '1px solid #e5e7eb',
          backgroundColor: '#ffffff',
          borderRadius: '12px 12px 0 0',
          flexShrink: 0
        }}>
          <h2 style={{ 
            fontSize: '20px', 
            fontWeight: '600', 
            margin: '0 0 8px 0', 
            color: '#111827',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            🌊 Flow Builder
          </h2>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: '0 0 16px 0' }}>
            {activeTab === 'templates' ? 'Click on nodes to add them to your flow' : 'Click on saved flows to load them'}
          </p>

          {/* Tabs */}
          <div style={{ 
            display: 'flex', 
            gap: '2px',
            backgroundColor: '#f3f4f6',
            padding: '2px',
            borderRadius: '6px'
          }}>
            <button
              onClick={() => setActiveTab('templates')}
              style={{
                flex: 1,
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: '500',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: activeTab === 'templates' ? '#ffffff' : 'transparent',
                color: activeTab === 'templates' ? '#111827' : '#6b7280',
                boxShadow: activeTab === 'templates' ? '0 1px 2px rgba(0, 0, 0, 0.05)' : 'none'
              }}
            >
              Templates
            </button>
            <button
              onClick={() => setActiveTab('myFlows')}
              style={{
                flex: 1,
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: '500',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: activeTab === 'myFlows' ? '#ffffff' : 'transparent',
                color: activeTab === 'myFlows' ? '#111827' : '#6b7280',
                boxShadow: activeTab === 'myFlows' ? '0 1px 2px rgba(0, 0, 0, 0.05)' : 'none'
              }}
            >
              My Flows
            </button>
            <button
              onClick={() => setActiveTab('sharedFlows')}
              style={{
                flex: 1,
                padding: '6px 12px',
                fontSize: '12px',
                fontWeight: '500',
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                backgroundColor: activeTab === 'sharedFlows' ? '#ffffff' : 'transparent',
                color: activeTab === 'sharedFlows' ? '#111827' : '#6b7280',
                boxShadow: activeTab === 'sharedFlows' ? '0 1px 2px rgba(0, 0, 0, 0.05)' : 'none'
              }}
            >
              Shared
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div 
          className="components-scroll"
          style={{ 
            flex: 1, 
            overflowY: 'auto',
            padding: '16px'
          }}
        >
          <style>{`
            .components-scroll::-webkit-scrollbar {
              width: 6px;
            }
            .components-scroll::-webkit-scrollbar-track {
              background: #f9fafb;
              border-radius: 3px;
            }
            .components-scroll::-webkit-scrollbar-thumb {
              background: #d1d5db;
              border-radius: 3px;
            }
            .components-scroll::-webkit-scrollbar-thumb:hover {
              background: #9ca3af;
            }
          `}</style>

          {/* Templates Tab */}
          {activeTab === 'templates' && Object.entries(groupedTemplates).map(([category, templates]) => (
            <div key={category} style={{ marginBottom: '24px' }}>
              <h3 style={{ 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '12px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                {category}
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {templates.map((template) => (
                  <button
                    key={template.type}
                    onClick={() => addNode(template)}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f9fafb',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      fontSize: '14px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f3f4f6';
                      e.currentTarget.style.borderColor = '#d1d5db';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb';
                      e.currentTarget.style.borderColor = '#e5e7eb';
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px', 
                      marginBottom: '4px' 
                    }}>
                      <span style={{ fontSize: '16px' }}>{template.icon}</span>
                      <span style={{ fontWeight: '500', color: '#111827' }}>{template.label}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginLeft: '28px' }}>
                      {template.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* My Flows Tab */}
          {activeTab === 'myFlows' && (
            <div>
              <h3 style={{ 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '12px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                My Saved Flows
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {savedFlows.myFlows.map((flow) => (
                  <button
                    key={flow.id}
                    onClick={() => loadFlow(flow)}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f9fafb',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      fontSize: '14px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f3f4f6';
                      e.currentTarget.style.borderColor = '#d1d5db';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb';
                      e.currentTarget.style.borderColor = '#e5e7eb';
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px', 
                      marginBottom: '4px' 
                    }}>
                      <span style={{ fontSize: '16px' }}>📋</span>
                      <span style={{ fontWeight: '500', color: '#111827' }}>{flow.name}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginLeft: '28px' }}>
                      {flow.description}
                    </div>
                    <div style={{ fontSize: '11px', color: '#9ca3af', marginLeft: '28px', marginTop: '4px' }}>
                      {flow.nodes.length} nodes
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Shared Flows Tab */}
          {activeTab === 'sharedFlows' && (
            <div>
              <h3 style={{ 
                fontSize: '14px', 
                fontWeight: '600', 
                color: '#374151', 
                marginBottom: '12px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}>
                Shared Flow Templates
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {savedFlows.sharedFlows.map((flow) => (
                  <button
                    key={flow.id}
                    onClick={() => loadFlow(flow)}
                    style={{
                      padding: '12px 16px',
                      backgroundColor: '#f9fafb',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease',
                      fontSize: '14px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f3f4f6';
                      e.currentTarget.style.borderColor = '#d1d5db';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f9fafb';
                      e.currentTarget.style.borderColor = '#e5e7eb';
                    }}
                  >
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '12px', 
                      marginBottom: '4px' 
                    }}>
                      <span style={{ fontSize: '16px' }}>🌐</span>
                      <span style={{ fontWeight: '500', color: '#111827' }}>{flow.name}</span>
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280', marginLeft: '28px' }}>
                      {flow.description}
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between',
                      fontSize: '11px', 
                      color: '#9ca3af', 
                      marginLeft: '28px', 
                      marginTop: '4px' 
                    }}>
                      <span>{flow.nodes.length} nodes</span>
                      <span>by {flow.author}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Actions - Fixed at bottom */}
        <div style={{ 
          padding: '16px 20px', 
          borderTop: '1px solid #e5e7eb',
          backgroundColor: '#ffffff',
          borderRadius: '0 0 12px 12px',
          flexShrink: 0
        }}>
          <button
            onClick={() => {
              setNodes([]);
              setEdges([]);
              setNodeIdCounter(1);
            }}
            style={{
              width: '100%',
              padding: '10px 16px',
              backgroundColor: '#ef4444',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              marginBottom: '8px'
            }}
          >
            🗑️ Clear All
          </button>
          
          <button
            onClick={() => {
              console.log('Nodes:', nodes);
              console.log('Edges:', edges);
              alert('Flow exported to console!');
            }}
            style={{
              width: '100%',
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
            💾 Export Flow
          </button>
        </div>
      </div>

      {/* Flow Canvas */}
      <div style={{ 
        flex: 1, 
        position: 'relative',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        overflow: 'hidden'
      }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
          style={{ backgroundColor: '#f8fafc' }}
        >
          <Background 
            gap={20} 
            size={1} 
            color="#e2e8f0"
          />
          <Controls 
            style={{
              background: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px'
            }}
          />
        </ReactFlow>

        {/* Flow Execution Controls */}
        {nodes.length > 0 && (
          <div style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            alignItems: 'flex-end'
          }}>
            {/* Execute Button */}
            <button
              onClick={executeFlow}
              disabled={isExecuting}
              style={{
                padding: '12px 20px',
                backgroundColor: isExecuting ? '#6b7280' : '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: isExecuting ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.2s ease',
                minWidth: '140px',
                justifyContent: 'center'
              }}
            >
              {isExecuting ? (
                <>
                  <div style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid #ffffff',
                    borderTop: '2px solid transparent',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }} />
                  <span>Running...</span>
                </>
              ) : (
                <>
                  <span>▶️</span>
                  <span>Execute Flow</span>
                </>
              )}
            </button>

            {/* Execution Status Message */}
            {executionStatus !== 'idle' && (
              <div style={{
                padding: '12px 16px',
                backgroundColor: executionStatus === 'success' ? '#dcfce7' : 
                               executionStatus === 'error' ? '#fef2f2' : '#f0f9ff',
                color: executionStatus === 'success' ? '#166534' : 
                       executionStatus === 'error' ? '#dc2626' : '#1e40af',
                border: `1px solid ${
                  executionStatus === 'success' ? '#bbf7d0' : 
                  executionStatus === 'error' ? '#fecaca' : '#bfdbfe'
                }`,
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '500',
                maxWidth: '300px',
                textAlign: 'right',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span>
                  {executionStatus === 'success' ? '✅' : 
                   executionStatus === 'error' ? '❌' : '⏳'}
                </span>
                <span>{executionMessage}</span>
              </div>
            )}
          </div>
        )}
        
        {/* Instructions Overlay */}
        {nodes.length <= 2 && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(255, 255, 255, 0.95)',
            padding: '24px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            textAlign: 'center',
            border: '1px solid #e5e7eb',
            pointerEvents: 'none'
          }}>
            <div style={{ fontSize: '24px', marginBottom: '8px' }}>🌊</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: '0 0 8px 0', color: '#111827' }}>
              Welcome to Flow Builder
            </h3>
            <p style={{ fontSize: '14px', color: '#6b7280', margin: 0, maxWidth: '300px' }}>
              Click on nodes from the sidebar to add them to your flow. Connect nodes by dragging from one to another. Click a node to edit settings or delete it.
            </p>
          </div>
        )}
      </div>

      {/* Node Settings Modal */}
      {showNodeSettings && (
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
            width: '400px',
            maxWidth: '90vw',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{
              fontSize: '18px',
              fontWeight: '600',
              margin: '0 0 16px 0',
              color: '#111827',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              ⚙️ Node Settings
            </h3>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                Label
              </label>
              <input
                type="text"
                value={nodeSettings.label}
                onChange={(e) => setNodeSettings({ ...nodeSettings, label: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="Node label"
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                Description
              </label>
              <textarea
                value={nodeSettings.description}
                onChange={(e) => setNodeSettings({ ...nodeSettings, description: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  minHeight: '60px',
                  resize: 'vertical',
                  boxSizing: 'border-box'
                }}
                placeholder="Node description"
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                Timeout (seconds)
              </label>
              <input
                type="number"
                value={nodeSettings.timeout}
                onChange={(e) => setNodeSettings({ ...nodeSettings, timeout: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="30"
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '500',
                color: '#374151',
                marginBottom: '4px'
              }}>
                Retry Count
              </label>
              <input
                type="number"
                value={nodeSettings.retries}
                onChange={(e) => setNodeSettings({ ...nodeSettings, retries: e.target.value })}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '6px',
                  fontSize: '14px',
                  boxSizing: 'border-box'
                }}
                placeholder="3"
              />
            </div>

            {selectedNode?.type === 'condition' && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '500',
                  color: '#374151',
                  marginBottom: '4px'
                }}>
                  Condition
                </label>
                <input
                  type="text"
                  value={nodeSettings.condition}
                  onChange={(e) => setNodeSettings({ ...nodeSettings, condition: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    boxSizing: 'border-box'
                  }}
                  placeholder="value > 100"
                />
              </div>
            )}

            {/* Component-specific settings */}
            {renderComponentSpecificSettings()}

            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'space-between',
              marginTop: '24px'
            }}>
              <button
                onClick={deleteNode}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                🗑️ Delete Node
              </button>
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => setShowNodeSettings(false)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#f3f4f6',
                    color: '#374151',
                    border: '1px solid #d1d5db',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={saveNodeSettings}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    fontSize: '14px',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Execution Input Form Modal */}
      {showExecutionForm && (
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
            maxWidth: '90vw',
            maxHeight: '80vh',
            overflowY: 'auto',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
            border: '1px solid #e5e7eb'
          }}>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              margin: '0 0 8px 0',
              color: '#111827',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              🚀 Execute Flow
            </h3>
            
            <p style={{
              fontSize: '14px',
              color: '#6b7280',
              margin: '0 0 24px 0',
              lineHeight: '1.5'
            }}>
              Please provide the required inputs to execute your flow. These inputs will be processed by the respective components in your workflow.
            </p>

            {Object.entries(executionInputs).map(([key, input]) => (
              <div key={key} style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '8px',
                  
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <span>{input.icon}</span>
                  {input.label}
                  {input.required && <span style={{ color: '#ef4444' }}>*</span>}
                </label>

                {input.type === 'url' && (
                  <input
                    type="url"
                    value={input.value}
                    onChange={(e) => setExecutionInputs({
                      ...executionInputs,
                      [key]: { ...input, value: e.target.value }
                    })}
                    placeholder={input.placeholder}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s ease',
                      backgroundColor: '#ffffff'
                    }}
                  />
                )}

                {input.type === 'text' && (
                  <input
                    type="text"
                    value={input.value}
                    onChange={(e) => setExecutionInputs({
                      ...executionInputs,
                      [key]: { ...input, value: e.target.value }
                    })}
                    placeholder={input.placeholder}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s ease',
                      backgroundColor: '#ffffff'
                    }}
                  />
                )}

                {input.type === 'textarea' && (
                  <textarea
                    value={input.value}
                    onChange={(e) => setExecutionInputs({
                      ...executionInputs,
                      [key]: { ...input, value: e.target.value }
                    })}
                    placeholder={input.placeholder}
                    rows={4}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      fontSize: '14px',
                      boxSizing: 'border-box',
                      transition: 'border-color 0.2s ease',
                      backgroundColor: '#ffffff',
                      resize: 'vertical',
                      minHeight: '80px'
                    }}
                  />
                )}

                {input.type === 'file' && (
                  <div style={{
                    border: '2px dashed #d1d5db',
                    borderRadius: '8px',
                    padding: '20px',
                    textAlign: 'center',
                    transition: 'border-color 0.2s ease',
                    backgroundColor: '#f9fafb'
                  }}>
                    <input
                      type="file"
                      accept={input.accept}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        setExecutionInputs({
                          ...executionInputs,
                          [key]: { ...input, value: file }
                        });
                      }}
                      style={{
                        width: '100%',
                        padding: '8px',
                        border: 'none',
                        backgroundColor: 'transparent',
                        fontSize: '14px',
                        cursor: 'pointer'
                      }}
                    />
                    <p style={{
                      fontSize: '12px',
                      color: '#6b7280',
                      margin: '8px 0 0 0'
                    }}>
                      {input.accept === '.pdf' ? 'Select a PDF file to upload' : 'Select a file to upload'}
                    </p>
                  </div>
                )}
              </div>
            ))}

            <div style={{
              display: 'flex',
              gap: '12px',
              justifyContent: 'flex-end',
              marginTop: '32px',
              paddingTop: '20px',
              borderTop: '1px solid #e5e7eb'
            }}>
              <button
                onClick={() => setShowExecutionForm(false)}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#f3f4f6',
                  color: '#374151',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleExecutionFormSubmit}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                ▶️ Execute Flow
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
};

export default FlowEditor;
