import React, { useState, useCallback, useMemo, useEffect } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';

import FloatingEdge from './extensions/floating/FloatingEdge';
import FloatingConnectionLine from './extensions/floating/FloatingConnectionLine';

const edgeTypes = {
  floating: FloatingEdge,
};

// Sample mindmaps data structure for backend reference
const sampleMindmapsData = [
 {
  "id": "uuid-12345-67890",
  "title": "n8n Workflow Automation 🚀",
  "description": "Comprehensive guide to n8n workflow automation concepts, including core features, workflow components, setup, use cases, and community ecosystem",
  "category": "Technology",
  "createdAt": "2025-10-20T10:00:00Z",
  "updatedAt": "2025-10-22T15:30:00Z",
  "tags": [
    "n8n",
    "workflow-automation",
    "open-source",
    "no-code",
    "api-integration"
  ],
  "data": {
    "name": "n8n workflow automation 🚀",
    "children": [
      {
        "name": "🔧 Core Features (Open-Source Automation Tool)",
        "children": [
          {
            "name": "Free and open-source (MIT license)"
          },
          {
            "name": "Self-hosted or cloud-deployable"
          },
          {
            "name": "Visual workflow editor with drag-and-drop nodes"
          },
          {
            "name": "No-code/low-code accessibility"
          }
        ]
      },
      {
        "name": "🧩 Workflow Components (Building Blocks)",
        "children": [
          {
            "name": "Nodes: Individual tasks/actions (e.g., API calls)"
          },
          {
            "name": "Triggers: Workflow initiators (e.g., time-based events)"
          },
          {
            "name": "Actions: Task executions (e.g., data transformations)"
          },
          {
            "name": "Connections: Logical flow between nodes"
          }
        ]
      },
      {
        "name": "⚙️ Setup & Integration (Getting Started)",
        "children": [
          {
            "name": "Install via Docker, npm, or cloud platforms"
          },
          {
            "name": "Connect APIs, databases, or IoT devices"
          },
          {
            "name": "Use pre-built nodes or create custom nodes"
          },
          {
            "name": "Test workflows with real-time monitoring"
          }
        ]
      },
      {
        "name": "⚡ Use Cases (Automation Examples)",
        "children": [
          {
            "name": "Automate repetitive tasks (e.g., data entry)"
          },
          {
            "name": "Sync data between apps (e.g., CRM + email tools)"
          },
          {
            "name": "Trigger workflows from external events"
          },
          {
            "name": "Build complex pipelines with conditional logic"
          }
        ]
      },
      {
        "name": "🌍 Community & Ecosystem (Collaboration)",
        "children": [
          {
            "name": "Active GitHub community for contributions"
          },
          {
            "name": "Pre-built node library for popular services"
          },
          {
            "name": "Custom node development support"
          },
          {
            "name": "Documentation and tutorials for learning"
          }
        ]
      }
    ]
  }
} 
,{
  "id": "uuid-12345-6789220",
  "title": "Machine Learning 🤖",
  "description": "Comprehensive guide to machine learning types, algorithms, applications, and challenges",
  "category": "Technology",
  "createdAt": "2025-10-20T10:00:00Z",
  "updatedAt": "2025-10-22T15:30:00Z",
  "tags": [
    "machine-learning",
    "ai",
    "algorithms",
    "data-science",
    "ml-models"
  ],
  "data": {
    "name": "Machine Learning 🤖",
    "children": [
      {
        "name": "🔍 Supervised Learning (Labeled Data Training)",
        "children": [
          {
            "name": "Algorithms: Regression, Classification"
          },
          {
            "name": "Examples: Linear Regression, Decision Trees"
          },
          {
            "name": "Applications: Predictive modeling, spam detection"
          }
        ]
      },
      {
        "name": "🌐 Unsupervised Learning (Pattern Discovery)",
        "children": [
          {
            "name": "Techniques: Clustering, Dimensionality Reduction"
          },
          {
            "name": "Algorithms: K-means, PCA"
          },
          {
            "name": "Applications: Customer segmentation, anomaly detection"
          }
        ]
      },
      {
        "name": "🎮 Reinforcement Learning (Reward-Based Learning)",
        "children": [
          {
            "name": "Learning through rewards/penalties"
          },
          {
            "name": "Applications: Game playing, robotics"
          },
          {
            "name": "Key concepts: Q-learning, policy gradients"
          }
        ]
      },
      {
        "name": "🚀 Applications (Real-World Uses)",
        "children": [
          {
            "name": "Computer Vision: Image recognition"
          },
          {
            "name": "NLP: Chatbots, translation"
          },
          {
            "name": "Healthcare: Disease prediction"
          },
          {
            "name": "Finance: Fraud detection"
          }
        ]
      },
      {
        "name": "⚠️ Challenges (Common Issues)",
        "children": [
          {
            "name": "Overfitting: Model memorization"
          },
          {
            "name": "Data quality: Bias, noise"
          },
          {
            "name": "Ethical concerns: Privacy, fairness"
          }
        ]
      }
    ]
  }
},
  {
  "id": "uuid-abcde-fghij",
  "title": "Python 🐍",
  "description": "Comprehensive guide to Python programming fundamentals and practical applications",
  "category": "Education",
  "createdAt": "2025-10-20T10:00:00Z",
  "updatedAt": "2025-10-22T15:30:00Z",
  "tags": [
    "python",
    "programming",
    "setup",
    "core-concepts",
    "learning-resources"
  ],
  "data": {
    "name": "Python Learning 🐍",
    "children": [
      {
        "name": "💻 Setup & Environment (Installation & Tools)",
        "children": [
          {
            "name": "Install Python from python.org"
          },
          {
            "name": "Choose IDE: PyCharm, VS Code"
          },
          {
            "name": "Set up virtual environments"
          }
        ]
      },
      {
        "name": "🧠 Core Concepts (Fundamental Syntax & Logic)",
        "children": [
          {
            "name": "Variables & Data Types (int, str, list)"
          },
          {
            "name": "Control Structures (if-else, loops)"
          },
          {
            "name": "Functions & Modules"
          },
          {
            "name": "Error Handling (try-except)"
          }
        ]
      },
      {
        "name": "📚 Learning Resources (Guided Practice)",
        "children": [
          {
            "name": "Interactive courses: Codecademy"
          },
          {
            "name": "Official Python documentation"
          },
          {
            "name": "Practice platforms: LeetCode, HackerRank"
          }
        ]
      }
    ]
  }
},
  {
    "id": "4",
    "title": "Cybersecurity Fundamentals 🔐",
    "description": "Essential cybersecurity concepts and best practices",
    "category": "Security",
    "createdAt": "2025-10-12T08:30:00Z",
    "updatedAt": "2025-10-21T13:45:00Z",
    "tags": ["cybersecurity", "security", "encryption", "privacy"],
    "data": {
      "name": "Cybersecurity Fundamentals 🔐",
      "children": [
        {
          "name": "🔑 Authentication & Authorization",
          "children": [
            { "name": "Multi-Factor Authentication (MFA)" },
            { "name": "Single Sign-On (SSO)" },
            { "name": "Role-Based Access Control (RBAC)" },
            { "name": "OAuth and JWT Tokens" }
          ]
        },
        {
          "name": "🔒 Encryption",
          "children": [
            { "name": "Symmetric vs Asymmetric Encryption" },
            { "name": "AES and RSA Algorithms" },
            { "name": "Hash Functions (SHA, MD5)" },
            { "name": "Digital Signatures" }
          ]
        },
        {
          "name": "🛡️ Network Security",
          "children": [
            { "name": "Firewalls and IDS/IPS" },
            { "name": "VPN and Secure Tunneling" },
            { "name": "SSL/TLS Certificates" },
            { "name": "Network Monitoring" }
          ]
        },
        {
          "name": "⚠️ Threat Detection",
          "children": [
            { "name": "Malware Analysis" },
            { "name": "Phishing Detection" },
            { "name": "SIEM Systems" },
            { "name": "Incident Response" }
          ]
        }
      ]
    }
  }
];

interface MindmapNode {
  name: string;
  children?: MindmapNode[];
}

interface MindmapData {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  tags: string[];
  data: MindmapNode;
}

const MindmapView: React.FC = () => {
  const [selectedMindmap, setSelectedMindmap] = useState<MindmapData | null>(null);
  const [mindmapsData, setMindmapsData] = useState<MindmapData[]>([]);
  const [isLocked, setIsLocked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Ensure all mindmap IDs are unique
  const ensureUniqueMindmapIds = (mindmaps: MindmapData[]): MindmapData[] => {
    const usedIds = new Set<string>();
    
    const generateUniqueId = (baseId: string = "", length: number = 12): string => {
      let id: string;
      let attempts = 0;
      const maxAttempts = 1000;
      
      do {
        if (baseId && attempts === 0) {
          id = baseId;
        } else {
          // Generate random ID with format: mindmap-XXXXXXXXXX
          const timestamp = Date.now().toString(36);
          const randomString = Math.random().toString(36).substr(2, length - timestamp.length);
          id = `mindmap-${timestamp}${randomString}`.substr(0, length + 8);
        }
        attempts++;
      } while (usedIds.has(id) && attempts < maxAttempts);
      
      if (attempts >= maxAttempts) {
        // Fallback to timestamp-based ID if we can't generate unique ID
        id = `mindmap-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
      }
      
      usedIds.add(id);
      return id;
    };
    
    // Update mindmap IDs to ensure uniqueness
    const updatedMindmaps = mindmaps.map((mindmap) => {
      const originalId = mindmap.id;
      const newId = generateUniqueId(originalId);
      
      if (originalId !== newId) {
        console.log(`[MINDMAP] Updated ID: ${originalId} → ${newId}`);
      }
      
      return {
        ...mindmap,
        id: newId
      };
    });
    
    console.log(`[MINDMAP] Ensured unique IDs for ${updatedMindmaps.length} mindmaps, generated ${usedIds.size} unique IDs`);
    return updatedMindmaps;
  };

  // Load static mindmaps
  const loadStaticMindmaps = () => {
    setLoading(true);
    setError(null);
    
    try {
      // Use static sample data directly
      const uniqueMindmaps = ensureUniqueMindmapIds(sampleMindmapsData);
      setMindmapsData(uniqueMindmaps);
      
      // Set the first mindmap as selected if available
      if (uniqueMindmaps.length > 0) {
        setSelectedMindmap(uniqueMindmaps[0]);
      }
      
      console.log(`Loaded ${uniqueMindmaps.length} static mindmaps`);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('Error loading mindmaps:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add CSS animation for spinner
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  // useEffect to load static mindmaps on component mount
  React.useEffect(() => {
    loadStaticMindmaps();
  }, []); // Empty dependency array means this runs once on mount

  // Convert mindmap JSON structure to React Flow nodes and edges
  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
    if (!selectedMindmap) return { nodes: [], edges: [] };

    const convertToFlowData = (data: MindmapNode) => {
      const nodes: Node[] = [];
      const edges: Edge[] = [];
      let nodeId = 0;
      const nodePositions = new Map<string, { x: number; y: number; width: number; height: number }>();
      const occupiedSpaces: Array<{ x: number; y: number; width: number; height: number }> = [];

      // Dynamic node sizing based on content
      const calculateNodeSize = (text: string, level: number) => {
        const baseWidth = Math.max(120, Math.min(text.length * 6 + 40, 280));
        
        const fontSize = level === 0 ? 16 : level === 1 ? 14 : level === 2 ? 13 : level === 3 ? 12 : 11;
        const lineHeight = 1.3;
        const padding = 16;
        
        const charactersPerLine = Math.floor((baseWidth - padding * 2) / (fontSize * 0.6));
        const estimatedLines = Math.max(1, Math.ceil(text.length / charactersPerLine));
        
        const textHeight = estimatedLines * (fontSize * lineHeight);
        const dynamicHeight = Math.max(
          textHeight + padding * 2,
          level === 0 ? 60 : level === 1 ? 50 : 40
        );
        
        return {
          width: level === 0 ? Math.max(baseWidth, 200) : 
                 level === 1 ? Math.max(baseWidth, 170) : 
                 Math.max(baseWidth, 150),
          height: Math.round(dynamicHeight)
        };
      };

      // Collision detection
      const isColliding = (x: number, y: number, width: number, height: number, buffer = 50) => {
        const nodeRect = {
          left: x - width/2 - buffer,
          right: x + width/2 + buffer,
          top: y - height/2 - buffer,
          bottom: y + height/2 + buffer
        };

        return occupiedSpaces.some(space => {
          const spaceRect = {
            left: space.x - space.width/2,
            right: space.x + space.width/2,
            top: space.y - space.height/2,
            bottom: space.y + space.height/2
          };

          return !(nodeRect.right < spaceRect.left || 
                   nodeRect.left > spaceRect.right ||
                   nodeRect.bottom < spaceRect.top || 
                   nodeRect.top > spaceRect.bottom);
        });
      };

      // Find safe position
      const findSafePosition = (preferredX: number, preferredY: number, width: number, height: number, level: number) => {
        let x = preferredX;
        let y = preferredY;
        let attempts = 0;
        const maxAttempts = 100;
        const step = 40;

        while (isColliding(x, y, width, height) && attempts < maxAttempts) {
          if (level === 1) {
            const direction = attempts % 2 === 0 ? 1 : -1;
            x = preferredX + (direction * step * Math.ceil(attempts / 2));
          } else {
            const spiralRadius = Math.ceil(attempts / 8) * step;
            const angle = (attempts % 8) * (Math.PI / 4);
            x = preferredX + Math.cos(angle) * spiralRadius;
            y = preferredY + Math.sin(angle) * spiralRadius;
          }
          attempts++;
        }

        return { x, y };
      };

      const addNode = (item: MindmapNode, parentId?: string, level = 0, siblingIndex = 0, totalSiblings = 1) => {
        const currentId = `node-${nodeId++}`;
        const { width, height } = calculateNodeSize(item.name, level);
        
        let x: number, y: number;
        
        if (level === 0) {
          x = 400;
          y = 300;
        } else if (level === 1) {
          const centerX = 400;
          const centerY = 300;
          const radius = 250;
          
          const angle = (siblingIndex / totalSiblings) * 2 * Math.PI - Math.PI/2;
          const preferredX = centerX + Math.cos(angle) * radius;
          const preferredY = centerY + Math.sin(angle) * radius;
          
          const safePos = findSafePosition(preferredX, preferredY, width, height, level);
          x = safePos.x;
          y = safePos.y;
        } else {
          const parentPos = parentId ? nodePositions.get(parentId) : null;
          if (parentPos) {
            const branchDistance = 180;
            
            const centerX = 400;
            const centerY = 300;
            const parentAngle = Math.atan2(parentPos.y - centerY, parentPos.x - centerX);
            
            const spreadAngle = Math.PI / 4;
            const childAngle = parentAngle + (siblingIndex - (totalSiblings - 1) / 2) * (spreadAngle / Math.max(1, totalSiblings - 1));
            
            const preferredX = parentPos.x + Math.cos(childAngle) * branchDistance;
            const preferredY = parentPos.y + Math.sin(childAngle) * branchDistance;
            
            const safePos = findSafePosition(preferredX, preferredY, width, height, level);
            x = safePos.x;
            y = safePos.y;
          } else {
            x = 400;
            y = 300;
          }
        }
        
        occupiedSpaces.push({ x, y, width, height });
        nodePositions.set(currentId, { x, y, width, height });

        // Node styles
        const getNodeStyle = (level: number, nodeWidth: number, nodeHeight: number) => {
          const levelColors = [
            {
              background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
              border: '#7C3AED',
              shadow: 'rgba(139, 92, 246, 0.4)',
              fontSize: '16px',
              fontWeight: '700',
              borderRadius: '25px'
            },
            {
              background: 'linear-gradient(135deg, #3B82F6, #1E40AF)',
              border: '#1E40AF',
              shadow: 'rgba(59, 130, 246, 0.4)',
              fontSize: '14px',
              fontWeight: '600',
              borderRadius: '18px'
            },
            {
              background: 'linear-gradient(135deg, #10B981, #059669)',
              border: '#059669',
              shadow: 'rgba(16, 185, 129, 0.4)',
              fontSize: '13px',
              fontWeight: '500',
              borderRadius: '15px'
            },
            {
              background: 'linear-gradient(135deg, #F59E0B, #D97706)',
              border: '#D97706',
              shadow: 'rgba(245, 158, 11, 0.4)',
              fontSize: '12px',
              fontWeight: '500',
              borderRadius: '12px'
            }
          ];

          const colorScheme = levelColors[Math.min(level, levelColors.length - 1)];

          return {
            width: `${nodeWidth}px`,
            height: `${nodeHeight}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center' as const,
            lineHeight: '1.3',
            wordBreak: 'break-word' as const,
            whiteSpace: 'normal' as const,
            padding: '12px 16px',
            boxSizing: 'border-box' as const,
            background: colorScheme.background,
            color: 'white',
            border: `3px solid ${colorScheme.border}`,
            borderRadius: colorScheme.borderRadius,
            fontSize: colorScheme.fontSize,
            fontWeight: colorScheme.fontWeight,
            boxShadow: `0 6px 20px ${colorScheme.shadow}`,
            overflow: 'hidden',
          };
        };

        nodes.push({
          id: currentId,
          type: 'default',
          position: { x: x - width/2, y: y - height/2 },
          data: { label: item.name },
          style: getNodeStyle(level, width, height),
        });

        // Add edge from parent
        if (parentId) {
          const levelColors = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B'];
          const edgeColor = levelColors[Math.min(level - 1, levelColors.length - 1)] || '#6366F1';

          edges.push({
            id: `edge-${parentId}-${currentId}`,
            source: parentId,
            target: currentId,
            type: 'floating',
            style: {
              stroke: edgeColor,
              strokeWidth: level === 1 ? 4 : level === 2 ? 3 : 2,
            },
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: edgeColor,
              width: 20,
              height: 20,
            },
            animated: level === 1,
          });
        }

        // Add children recursively
        if (item.children && item.children.length > 0) {
          item.children.forEach((child, childIndex) => {
            addNode(child, currentId, level + 1, childIndex, item.children!.length);
          });
        }
      };

      addNode(data, undefined, 0, 0, 1);
      return { nodes, edges };
    };

    return convertToFlowData(selectedMindmap.data);
  }, [selectedMindmap]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Update nodes and edges when selectedMindmap changes
  useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={{
      height: '100vh',
      backgroundColor: '#f8fafc',
      fontFamily: 'Inter, system-ui, sans-serif',
      display: 'flex'
    }}>
      {/* Left Sidebar - Mindmap List */}
      <div style={{
        width: '350px',
        backgroundColor: 'white',
        borderRight: '1px solid #e2e8f0',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        overflowY: 'auto'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 20px 16px',
          borderBottom: '1px solid #f1f5f9'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '8px'
          }}>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#1e293b',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              🧠 Mind Maps
            </h2>
            <button
              onClick={loadStaticMindmaps}
              disabled={loading}
              style={{
                padding: '6px 8px',
                backgroundColor: loading ? '#f1f5f9' : '#3b82f6',
                color: loading ? '#94a3b8' : 'white',
                border: 'none',
                borderRadius: '6px',
                fontSize: '12px',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              🔄 {loading ? 'Loading...' : 'Refresh'}
            </button>
          </div>
          <p style={{
            fontSize: '14px',
            color: '#64748b',
            margin: 0
          }}>
            Select a mindmap to visualize ({mindmapsData.length} available)
          </p>
        </div>

        {/* Mindmap List */}
        <div style={{ padding: '16px 20px', flex: 1 }}>
          {loading ? (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px 0',
              flexDirection: 'column'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                border: '3px solid #e5e7eb',
                borderTop: '3px solid #3b82f6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                marginBottom: '12px'
              }}></div>
              <p style={{ color: '#6b7280', fontSize: '14px', margin: 0 }}>Loading mindmaps...</p>
            </div>
          ) : error ? (
            <div style={{
              backgroundColor: '#fee2e2',
              border: '1px solid #fecaca',
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '16px',
              textAlign: 'center'
            }}>
              <p style={{ color: '#dc2626', margin: 0, fontSize: '14px' }}>
                {error}
              </p>
              <button
                onClick={loadStaticMindmaps}
                style={{
                  marginTop: '8px',
                  padding: '6px 12px',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                Retry
              </button>
            </div>
          ) : mindmapsData.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '40px 0',
              color: '#6b7280'
            }}>
              <p style={{ fontSize: '14px', margin: 0 }}>No mindmaps available</p>
            </div>
          ) : (
            mindmapsData.map((mindmap) => (
            <div
              key={mindmap.id}
              onClick={() => setSelectedMindmap(mindmap)}
              style={{
                padding: '16px',
                marginBottom: '12px',
                borderRadius: '12px',
                border: selectedMindmap?.id === mindmap.id ? '2px solid #3b82f6' : '1px solid #e2e8f0',
                backgroundColor: selectedMindmap?.id === mindmap.id ? '#eff6ff' : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: selectedMindmap?.id === mindmap.id 
                  ? '0 4px 12px rgba(59, 130, 246, 0.15)' 
                  : '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
              onMouseEnter={(e) => {
                if (selectedMindmap?.id !== mindmap.id) {
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                  e.currentTarget.style.borderColor = '#cbd5e1';
                }
              }}
              onMouseLeave={(e) => {
                if (selectedMindmap?.id !== mindmap.id) {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                }
              }}
            >
              <h3 style={{
                fontSize: '15px',
                fontWeight: '600',
                color: '#1e293b',
                margin: '0 0 6px 0',
                lineHeight: '1.3'
              }}>
                {mindmap.title}
              </h3>
              
              <p style={{
                fontSize: '13px',
                color: '#64748b',
                margin: '0 0 10px 0',
                lineHeight: '1.4'
              }}>
                {mindmap.description}
              </p>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px'
              }}>
                <span style={{
                  fontSize: '11px',
                  backgroundColor: '#f1f5f9',
                  color: '#475569',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontWeight: '500'
                }}>
                  {mindmap.category}
                </span>
              </div>
              
              <div style={{
                fontSize: '11px',
                color: '#94a3b8',
                display: 'flex',
                justifyContent: 'space-between'
              }}>
                <span>Updated: {formatDate(mindmap.updatedAt)}</span>
                <span>{mindmap.tags.length} tags</span>
              </div>
            </div>
          )))}
        </div>
      </div>

      {/* Right Panel - Mindmap Visualization */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        height: '100vh'
      }}>
        {selectedMindmap ? (
          <>
            {/* Header */}
            <div style={{
              padding: '20px 24px',
              backgroundColor: 'white',
              borderBottom: '1px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <h1 style={{
                  fontSize: '20px',
                  fontWeight: '700',
                  color: '#1e293b',
                  margin: '0 0 4px 0'
                }}>
                  {selectedMindmap.title}
                </h1>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontSize: '13px',
                  color: '#64748b'
                }}>
                  <span>{selectedMindmap.category}</span>
                  <span>•</span>
                  <span>Created: {formatDate(selectedMindmap.createdAt)}</span>
                  <span>•</span>
                  <span>{selectedMindmap.tags.join(', ')}</span>
                </div>
              </div>
              
              {/* Lock/Unlock Control */}
              <button
                onClick={() => setIsLocked(!isLocked)}
                style={{
                  padding: '10px 16px',
                  backgroundColor: isLocked ? '#ef4444' : '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.2s'
                }}
              >
                <span>{isLocked ? '🔒' : '🔓'}</span>
                <span>{isLocked ? 'Locked' : 'Interactive'}</span>
              </button>
            </div>
            
            {/* Mindmap Visualization */}
            <div style={{ flex: 1, position: 'relative' }}>
              <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                edgeTypes={edgeTypes}
                connectionLineComponent={FloatingConnectionLine}
                fitView
                fitViewOptions={{ 
                  padding: 50,
                  minZoom: 0.1,
                  maxZoom: 2,
                  duration: 800
                }}
                minZoom={0.1}
                maxZoom={3}
                nodesDraggable={!isLocked}
                nodesConnectable={false}
                elementsSelectable={!isLocked}
                panOnDrag={!isLocked}
                zoomOnScroll={!isLocked}
                zoomOnPinch={!isLocked}
                zoomOnDoubleClick={!isLocked}
              >
                <Controls 
                  showZoom={!isLocked}
                  showFitView={!isLocked}
                  showInteractive={false}
                  position="bottom-right"
                  style={{
                    opacity: isLocked ? 0.3 : 1,
                    pointerEvents: isLocked ? 'none' : 'auto'
                  }}
                />
                <Background 
                  variant={BackgroundVariant.Dots} 
                  gap={30} 
                  size={1.5}
                  color={isLocked ? '#f3f4f6' : '#d1d5db'}
                />
              </ReactFlow>
            </div>
          </>
        ) : (
          <div style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            color: '#64748b'
          }}>
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>🧠</div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>
              Select a Mindmap
            </h3>
            <p style={{ fontSize: '14px', textAlign: 'center' }}>
              Choose a mindmap from the left sidebar to start visualizing
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MindmapView;