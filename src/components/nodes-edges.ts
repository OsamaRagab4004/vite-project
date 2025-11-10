export const initialNodes = [
  {
    id: 'project-start',
    type: 'input',
    data: { 
      label: '🚀 Project Kickoff',
      milestone: 'Project Initiation',
      description: 'Project planning and team setup',
      status: 'completed',
      date: '2025-01-01'
    },
    position: { x: 250, y: 0 },
    style: {
      background: '#4CAF50',
      color: 'white',
      border: '2px solid #45a049',
      borderRadius: '8px',
      fontSize: '12px',
      width: 200,
      height: 60
    }
  },
  {
    id: 'requirements',
    data: { 
      label: '📋 Requirements Analysis',
      milestone: 'Requirements Complete',
      description: 'Gather and analyze all project requirements',
      status: 'completed',
      date: '2025-01-15'
    },
    position: { x: 100, y: 150 },
    style: {
      background: '#4CAF50',
      color: 'white',
      border: '2px solid #45a049',
      borderRadius: '8px',
      fontSize: '12px',
      width: 200,
      height: 60
    }
  },
  {
    id: 'design',
    data: { 
      label: '🎨 System Design',
      milestone: 'Design Approval',
      description: 'Create system architecture and UI/UX designs',
      status: 'in-progress',
      date: '2025-02-01'
    },
    position: { x: 400, y: 150 },
    style: {
      background: '#FF9800',
      color: 'white',
      border: '2px solid #f57c00',
      borderRadius: '8px',
      fontSize: '12px',
      width: 200,
      height: 60
    }
  },
  {
    id: 'development',
    data: { 
      label: '💻 Development Phase',
      milestone: 'Core Features Complete',
      description: 'Implement core functionality and features',
      status: 'pending',
      date: '2025-03-15'
    },
    position: { x: 250, y: 300 },
    style: {
      background: '#2196F3',
      color: 'white',
      border: '2px solid #1976d2',
      borderRadius: '8px',
      fontSize: '12px',
      width: 200,
      height: 60
    }
  },
  {
    id: 'testing',
    data: { 
      label: '🧪 Testing & QA',
      milestone: 'Quality Assurance',
      description: 'Comprehensive testing and bug fixes',
      status: 'pending',
      date: '2025-04-01'
    },
    position: { x: 100, y: 450 },
    style: {
      background: '#9C27B0',
      color: 'white',
      border: '2px solid #7b1fa2',
      borderRadius: '8px',
      fontSize: '12px',
      width: 200,
      height: 60
    }
  },
  {
    id: 'deployment',
    data: { 
      label: '🚀 Deployment',
      milestone: 'Production Release',
      description: 'Deploy to production environment',
      status: 'pending',
      date: '2025-04-15'
    },
    position: { x: 400, y: 450 },
    style: {
      background: '#607D8B',
      color: 'white',
      border: '2px solid #455a64',
      borderRadius: '8px',
      fontSize: '12px',
      width: 200,
      height: 60
    }
  },
  {
    id: 'project-complete',
    type: 'output',
    data: { 
      label: '✅ Project Complete',
      milestone: 'Project Delivery',
      description: 'Final delivery and project closure',
      status: 'pending',
      date: '2025-05-01'
    },
    position: { x: 250, y: 600 },
    style: {
      background: '#4CAF50',
      color: 'white',
      border: '2px solid #45a049',
      borderRadius: '8px',
      fontSize: '12px',
      width: 200,
      height: 60
    }
  },
];

export const initialEdges = [
  { 
    id: 'e-start-req', 
    source: 'project-start', 
    target: 'requirements', 
    animated: true,
    style: { stroke: '#666', strokeWidth: 2 },
    label: 'defines scope'
  },
  { 
    id: 'e-start-design', 
    source: 'project-start', 
    target: 'design', 
    animated: true,
    style: { stroke: '#666', strokeWidth: 2 },
    label: 'provides direction'
  },
  { 
    id: 'e-req-dev', 
    source: 'requirements', 
    target: 'development', 
    animated: true,
    style: { stroke: '#666', strokeWidth: 2 },
    label: 'specifies features'
  },
  { 
    id: 'e-design-dev', 
    source: 'design', 
    target: 'development', 
    animated: true,
    style: { stroke: '#666', strokeWidth: 2 },
    label: 'guides implementation'
  },
  { 
    id: 'e-dev-test', 
    source: 'development', 
    target: 'testing', 
    animated: true,
    style: { stroke: '#666', strokeWidth: 2 },
    label: 'delivers code'
  },
  { 
    id: 'e-dev-deploy', 
    source: 'development', 
    target: 'deployment', 
    animated: true,
    style: { stroke: '#666', strokeWidth: 2 },
    label: 'provides artifacts'
  },
  { 
    id: 'e-test-complete', 
    source: 'testing', 
    target: 'project-complete', 
    animated: true,
    style: { stroke: '#666', strokeWidth: 2 },
    label: 'validates quality'
  },
  { 
    id: 'e-deploy-complete', 
    source: 'deployment', 
    target: 'project-complete', 
    animated: true,
    style: { stroke: '#666', strokeWidth: 2 },
    label: 'enables launch'
  },
];
