import React, { useCallback, useMemo, useState } from 'react';
import { NodeViewWrapper, NodeViewProps } from '@tiptap/react';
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

import FloatingEdge from './floating/FloatingEdge';
import FloatingConnectionLine from './floating/FloatingConnectionLine';

const edgeTypes = {
  floating: FloatingEdge,
};

// Default mindmap data structure
const defaultMindmapData = {
  "name": "AI Marketing",
  "children": [
    {
      "name": "Analytics",
      "children": [
        { "name": "Customer Segmentation" },
        { "name": "Predictive Analytics" },
        { "name": "Behavioral Analysis" }
      ]
    },
    {
      "name": "Personalization",
      "children": [
        { "name": "Dynamic Content" },
        { "name": "Product Recommendations" },
        { "name": "Targeted Messaging" }
      ]
    },
    {
      "name": "Automation",
      "children": [
        { "name": "Chatbots" },
        { "name": "Email Marketing" },
        { "name": "Campaign Optimization" }
      ]
    }
  ]
};

interface MindmapNode {
  name: string;
  children?: MindmapNode[];
}

const MindmapComponent: React.FC<NodeViewProps> = () => {
  // Always use the default mindmap data
  const mindmapData = defaultMindmapData;
  
  // Lock/unlock state
  const [isLocked, setIsLocked] = useState(false);

  // Convert mindmap JSON structure to React Flow nodes and edges
  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
    const convertToFlowData = (data: MindmapNode) => {
      const nodes: Node[] = [];
      const edges: Edge[] = [];
      let nodeId = 0;
      const nodePositions = new Map<string, { x: number; y: number; width: number; height: number; direction?: string }>();
      const occupiedSpaces: Array<{ x: number; y: number; width: number; height: number }> = [];

      // Dynamic node sizing based on content
      const calculateNodeSize = (text: string, level: number) => {
        const baseWidth = Math.max(120, Math.min(text.length * 6 + 40, 250));
        
        // Calculate dynamic height based on text content
        const fontSize = level === 0 ? 16 : level === 1 ? 14 : level === 2 ? 13 : level === 3 ? 12 : level === 4 ? 11 : 10;
        const lineHeight = 1.3;
        const padding = 16; // 8px on top and bottom
        
        // Estimate number of lines based on text length and width
        const charactersPerLine = Math.floor((baseWidth - padding * 2) / (fontSize * 0.6));
        const estimatedLines = Math.max(1, Math.ceil(text.length / charactersPerLine));
        
        // Calculate height with minimum height for readability
        const textHeight = estimatedLines * (fontSize * lineHeight);
        const dynamicHeight = Math.max(
          textHeight + padding * 2, // Text height + padding
          level === 0 ? 60 : level === 1 ? 50 : 40 // Minimum heights per level
        );
        
        return {
          width: level === 0 ? Math.max(baseWidth, 180) : 
                 level === 1 ? Math.max(baseWidth, 150) : 
                 Math.max(baseWidth, 130),
          height: Math.round(dynamicHeight)
        };
      };

      // Collision detection with buffer zone
      const isColliding = (x: number, y: number, width: number, height: number, buffer = 40) => {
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

      // Find optimal position without conflicts
      const findSafePosition = (preferredX: number, preferredY: number, width: number, height: number, level: number) => {
        let x = preferredX;
        let y = preferredY;
        let attempts = 0;
        const maxAttempts = 200;
        const step = 30;

        while (isColliding(x, y, width, height) && attempts < maxAttempts) {
          if (level === 1) {
            // For first level, prefer horizontal movement
            const direction = attempts % 2 === 0 ? 1 : -1;
            x = preferredX + (direction * step * Math.ceil(attempts / 2));
          } else {
            // For deeper levels, spiral outward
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
        let direction: string = 'center'; // Track direction for arrow styling
        
        if (level === 0) {
          // Root node - center position
          x = 600;
          y = 350;
          direction = 'center';
        } else if (level === 1) {
          // First level - radial arrangement around center using all directions
          const centerX = 600;
          const centerY = 350;
          const radius = 280;
          
          // Use different directions: top, right, bottom, left, and diagonals
          const directions = [
            { angle: -Math.PI/2, dir: 'top' },     // Top
            { angle: 0, dir: 'right' },           // Right  
            { angle: Math.PI/2, dir: 'bottom' },   // Bottom
            { angle: Math.PI, dir: 'left' },       // Left
            { angle: -Math.PI/4, dir: 'topright' }, // Top-right
            { angle: Math.PI/4, dir: 'bottomright' }, // Bottom-right
            { angle: 3*Math.PI/4, dir: 'bottomleft' }, // Bottom-left
            { angle: -3*Math.PI/4, dir: 'topleft' }   // Top-left
          ];
          
          const directionIndex = siblingIndex % directions.length;
          const selectedDirection = directions[directionIndex];
          
          const preferredX = centerX + Math.cos(selectedDirection.angle) * radius;
          const preferredY = centerY + Math.sin(selectedDirection.angle) * radius;
          direction = selectedDirection.dir;
          
          const safePos = findSafePosition(preferredX, preferredY, width, height, level);
          x = safePos.x;
          y = safePos.y;
        } else {
          // Deeper levels - branch out from parent in the same general direction
          const parentPos = parentId ? nodePositions.get(parentId) : null;
          if (parentPos) {
            const branchDistance = 200;
            
            // Calculate angle from center to parent to maintain direction
            const centerX = 600;
            const centerY = 350;
            const parentAngle = Math.atan2(parentPos.y - centerY, parentPos.x - centerX);
            
            // Spread children around the parent's direction
            const spreadAngle = Math.PI / 3; // 60 degrees spread
            const childAngle = parentAngle + (siblingIndex - (totalSiblings - 1) / 2) * (spreadAngle / Math.max(1, totalSiblings - 1));
            
            const preferredX = parentPos.x + Math.cos(childAngle) * branchDistance;
            const preferredY = parentPos.y + Math.sin(childAngle) * branchDistance;
            
            // Determine direction based on angle
            if (childAngle >= -Math.PI/8 && childAngle < Math.PI/8) direction = 'right';
            else if (childAngle >= Math.PI/8 && childAngle < 3*Math.PI/8) direction = 'bottomright';
            else if (childAngle >= 3*Math.PI/8 && childAngle < 5*Math.PI/8) direction = 'bottom';
            else if (childAngle >= 5*Math.PI/8 && childAngle < 7*Math.PI/8) direction = 'bottomleft';
            else if (childAngle >= 7*Math.PI/8 || childAngle < -7*Math.PI/8) direction = 'left';
            else if (childAngle >= -7*Math.PI/8 && childAngle < -5*Math.PI/8) direction = 'topleft';
            else if (childAngle >= -5*Math.PI/8 && childAngle < -3*Math.PI/8) direction = 'top';
            else direction = 'topright';
            
            const safePos = findSafePosition(preferredX, preferredY, width, height, level);
            x = safePos.x;
            y = safePos.y;
          } else {
            // Fallback
            x = 600;
            y = 350;
            direction = 'center';
          }
        }
        
        // Register this node's space
        occupiedSpaces.push({ x, y, width, height });
        nodePositions.set(currentId, { x, y, width, height, direction });

        // Define node styles with dynamic dimensions and level-based colors
        const getNodeStyle = (level: number, nodeWidth: number, nodeHeight: number) => {
          const baseStyle = {
            width: `${nodeWidth}px`,
            height: `${nodeHeight}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center' as const,
            lineHeight: '1.3',
            wordBreak: 'break-word' as const,
            whiteSpace: 'normal' as const,
            padding: '8px 12px',
            boxSizing: 'border-box' as const,
            overflow: 'hidden',
          };

          // Color scheme for different levels - each level gets a unique color
          const levelColors = [
            // Level 0 - Root (Purple)
            {
              background: 'linear-gradient(135deg, #8B5CF6, #7C3AED)',
              border: '#7C3AED',
              shadow: 'rgba(139, 92, 246, 0.4)',
              fontSize: '16px',
              fontWeight: '700',
              borderRadius: '25px',
              borderWidth: '4px'
            },
            // Level 1 - First children (Blue)
            {
              background: 'linear-gradient(135deg, #3B82F6, #1E40AF)',
              border: '#1E40AF',
              shadow: 'rgba(59, 130, 246, 0.4)',
              fontSize: '14px',
              fontWeight: '600',
              borderRadius: '18px',
              borderWidth: '3px'
            },
            // Level 2 - Second children (Green)
            {
              background: 'linear-gradient(135deg, #10B981, #059669)',
              border: '#059669',
              shadow: 'rgba(16, 185, 129, 0.4)',
              fontSize: '13px',
              fontWeight: '500',
              borderRadius: '15px',
              borderWidth: '2px'
            },
            // Level 3 - Third children (Orange)
            {
              background: 'linear-gradient(135deg, #F59E0B, #D97706)',
              border: '#D97706',
              shadow: 'rgba(245, 158, 11, 0.4)',
              fontSize: '12px',
              fontWeight: '500',
              borderRadius: '12px',
              borderWidth: '2px'
            },
            // Level 4 - Fourth children (Red)
            {
              background: 'linear-gradient(135deg, #EF4444, #DC2626)',
              border: '#DC2626',
              shadow: 'rgba(239, 68, 68, 0.4)',
              fontSize: '11px',
              fontWeight: '500',
              borderRadius: '10px',
              borderWidth: '2px'
            },
            // Level 5 - Fifth children (Pink)
            {
              background: 'linear-gradient(135deg, #EC4899, #DB2777)',
              border: '#DB2777',
              shadow: 'rgba(236, 72, 153, 0.4)',
              fontSize: '11px',
              fontWeight: '400',
              borderRadius: '10px',
              borderWidth: '1px'
            },
            // Level 6+ - Deeper levels (Indigo)
            {
              background: 'linear-gradient(135deg, #6366F1, #4F46E5)',
              border: '#4F46E5',
              shadow: 'rgba(99, 102, 241, 0.4)',
              fontSize: '10px',
              fontWeight: '400',
              borderRadius: '8px',
              borderWidth: '1px'
            }
          ];

          // Get color scheme for current level (use last color for levels beyond our defined colors)
          const colorScheme = levelColors[Math.min(level, levelColors.length - 1)];

          return {
            ...baseStyle,
            background: colorScheme.background,
            color: 'white',
            border: `${colorScheme.borderWidth} solid ${colorScheme.border}`,
            borderRadius: colorScheme.borderRadius,
            fontSize: colorScheme.fontSize,
            fontWeight: colorScheme.fontWeight,
            boxShadow: `0 ${level === 0 ? 6 : level === 1 ? 4 : 3}px ${level === 0 ? 20 : level === 1 ? 15 : 10}px ${colorScheme.shadow}`,
          };
        };

        nodes.push({
          id: currentId,
          type: 'default',
          position: { x: x - width/2, y: y - height/2 },
          data: { 
            label: item.name,
          },
          style: getNodeStyle(level, width, height),
        });

        // Add edge from parent to current node with direction-aware styling
        if (parentId) {
          // Determine edge style based on level with matching colors
          const getEdgeStyle = (level: number) => {
            const levelColors = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#6366F1'];
            const baseColor = levelColors[Math.min(level - 1, levelColors.length - 1)] || '#6366F1';
            
            return {
              stroke: baseColor,
              strokeWidth: level === 1 ? 4 : level === 2 ? 3 : 2,
              strokeDasharray: level === 1 ? '0' : level === 2 ? '8,4' : '4,4',
            };
          };

          edges.push({
            id: `edge-${parentId}-${currentId}`,
            source: parentId,
            target: currentId,
            type: 'floating',
            style: getEdgeStyle(level),
            markerEnd: {
              type: MarkerType.ArrowClosed,
              color: (['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#6366F1'])[Math.min(level - 1, 6)] || '#6366F1',
              width: 20,
              height: 20,
            },
            animated: level === 1, // Animate first level connections for emphasis
          });
        }

        // Recursively add children
        if (item.children && item.children.length > 0) {
          item.children.forEach((child, childIndex) => {
            addNode(child, currentId, level + 1, childIndex, item.children!.length);
          });
        }
      };

      addNode(data, undefined, 0, 0, 1);
      return { nodes, edges };
    };

    return convertToFlowData(mindmapData);
  }, [mindmapData]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <NodeViewWrapper className="mindmap-wrapper">
      <div style={{
        border: '1px solid #E5E7EB',
        borderRadius: '12px',
        overflow: 'hidden',
        margin: '16px 0',
        backgroundColor: 'white'
      }}>
        {/* Header */}
        <div style={{
          padding: '12px 16px',
          backgroundColor: '#F9FAFB',
          borderBottom: '1px solid #E5E7EB',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ 
            fontSize: '16px', 
            fontWeight: '600', 
            color: '#1F2937',
            margin: 0
          }}>
            🧠 Mindmap: {mindmapData.name}
          </h3>
          
          {/* Lock/Unlock Control */}
          <button
            onClick={() => setIsLocked(!isLocked)}
            style={{
              padding: '8px 16px',
              backgroundColor: isLocked ? '#EF4444' : '#10B981',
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
            title={isLocked ? 'Click to unlock - Enable zoom, pan, and navigation' : 'Click to lock - Disable all interactions'}
          >
            <span style={{ fontSize: '16px' }}>{isLocked ? '🔒' : '🔓'}</span>
            <span>{isLocked ? 'Locked' : 'Unlocked'}</span>
          </button>
        </div>
        
        {/* Mindmap Visualization */}
        <div style={{ height: '800px', width: '100%' }}>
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
              padding: 100,
              minZoom: 0.1,
              maxZoom: 3,
              duration: 800,
              includeHiddenNodes: false
            }}
            minZoom={0.1}
            maxZoom={4}
            defaultViewport={{ x: 0, y: 0, zoom: 0.6 }}
            nodesDraggable={!isLocked}
            nodesConnectable={false}
            elementsSelectable={!isLocked}
            panOnDrag={!isLocked}
            selectionOnDrag={false}
            zoomOnScroll={!isLocked}
            zoomOnPinch={!isLocked}
            zoomOnDoubleClick={!isLocked}
            panOnScroll={false}
            preventScrolling={true}
            zoomActivationKeyCode={null}
            attributionPosition="bottom-right"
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
              color={isLocked ? '#F3F4F6' : '#D1D5DB'}
            />
          </ReactFlow>
        </div>
      </div>
    </NodeViewWrapper>
  );
};

export default MindmapComponent;