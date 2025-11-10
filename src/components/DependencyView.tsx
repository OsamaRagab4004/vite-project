import { useCallback, useState, useEffect } from 'react';
import {
  ReactFlow,
  addEdge,
  Panel,
  useNodesState,
  useEdgesState,
  MiniMap,
  Controls,
  Background,
  Node,
  Edge,
  Position,
  Connection,
  ConnectionLineType,
} from '@xyflow/react';
import dagre from 'dagre';

import tasksData from './tasks.json';

import '@xyflow/react/dist/style.css';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const nodeWidth = 220;
const nodeHeight = 80;

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'TB') => {
  const isHorizontal = direction === 'LR';
  
  if (dagreGraph.nodes().length > 0) {
    dagreGraph.nodes().forEach(nodeId => dagreGraph.removeNode(nodeId));
  }
  
  dagreGraph.setGraph({ 
    rankdir: direction, 
    nodesep: isHorizontal ? 80 : 120, 
    ranksep: isHorizontal ? 180 : 150,
    marginx: isHorizontal ? 100 : 50,
    marginy: isHorizontal ? 50 : 50,
    align: isHorizontal ? 'UL' : undefined
  });

  nodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: nodeWidth, height: nodeHeight });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const sortedNodes = [...nodes].sort((a, b) => {
    const nodeA = dagreGraph.node(a.id);
    const nodeB = dagreGraph.node(b.id);
    
    if (isHorizontal) {
      return nodeA.x - nodeB.x || nodeA.y - nodeB.y;
    } else {
      return nodeA.y - nodeB.y || nodeA.x - nodeB.x;
    }
  });

  sortedNodes.forEach((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    node.targetPosition = isHorizontal ? Position.Left : Position.Top;
    node.sourcePosition = isHorizontal ? Position.Right : Position.Bottom;

    node.position = {
      x: nodeWithPosition.x - nodeWidth / 2,
      y: nodeWithPosition.y - nodeHeight / 2,
    };

    return node;
  });

  return { nodes: sortedNodes, edges };
};

const DependencyView = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [currentLayout, setCurrentLayout] = useState('TB');
  const [selectedTask, setSelectedTask] = useState('task-2');

  useEffect(() => {
    const task = tasksData.find(t => t.id === selectedTask);
    if (task) {
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
        JSON.parse(JSON.stringify(task.nodes)),
        JSON.parse(JSON.stringify(task.edges)),
        currentLayout
      );
      setNodes(layoutedNodes);
      setEdges(layoutedEdges);
    }
  }, [selectedTask, currentLayout, setNodes, setEdges]);

  const onConnect = useCallback(
    (params: Edge | Connection) =>
      setEdges((eds: Edge[]) =>
        addEdge({ ...params, type: ConnectionLineType.SmoothStep, animated: true }, eds)
      ),
    [setEdges]
  );

  const onLayout = useCallback(
    (direction: string) => {
        const task = tasksData.find(t => t.id === selectedTask);
        if (task) {
            const nodesToLayout = JSON.parse(JSON.stringify(task.nodes));
            const edgesToLayout = JSON.parse(JSON.stringify(task.edges));

            const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
                nodesToLayout,
                edgesToLayout,
                direction
            );

            setNodes(layoutedNodes);
            setEdges(layoutedEdges);
            setCurrentLayout(direction);
        }
    },
    [selectedTask, setNodes, setEdges]
);


  return (
    <div style={{ height: '100vh', width: '100%', background: '#f5f5f5' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        connectionLineType={ConnectionLineType.SmoothStep}
        fitView
        defaultEdgeOptions={{
          type: 'smoothstep',
          animated: true,
          style: { strokeWidth: 2, stroke: '#333' }
        }}
      >
        <Panel 
          position="top-right" 
          style={{ 
            background: 'white', 
            padding: '15px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            minWidth: currentLayout === 'LR' ? '300px' : '250px'
          }}
        >
          <div style={{ 
            display: 'flex', 
            gap: '12px', 
            flexDirection: currentLayout === 'LR' ? 'row' : 'column',
            alignItems: currentLayout === 'LR' ? 'center' : 'stretch'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              marginBottom: currentLayout === 'LR' ? '0' : '10px'
            }}>
              <span style={{ fontSize: '16px' }}>🎯</span>
              <h3 style={{ 
                margin: 0, 
                fontSize: '14px', 
                fontWeight: 'bold',
                whiteSpace: 'nowrap'
              }}>
                Milestone View
              </h3>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              marginBottom: '10px'
            }}>
              <label htmlFor="task-select" style={{ fontSize: '12px', fontWeight: 'bold' }}>Select Task:</label>
              <select 
                id="task-select"
                value={selectedTask} 
                onChange={(e) => setSelectedTask(e.target.value)}
                style={{ fontSize: '15px', padding: '0px 32px', borderRadius: '6px', border: '1px solid #ccc' }}
              >
                {tasksData.map(task => (
                  <option key={task.id} value={task.id}>{task.name}</option>
                ))}
              </select>
            </div>
            
            <div style={{ 
              display: 'flex', 
              gap: '8px', 
              flexDirection: currentLayout === 'LR' ? 'row' : 'column'
            }}>
              <button 
                onClick={() => onLayout('TB')} 
                style={{ 
                  padding: '8px 12px', 
                  borderRadius: '6px', 
                  border: currentLayout === 'TB' ? '2px solid #4CAF50' : '1px solid #ccc',
                  background: currentLayout === 'TB' ? '#4CAF50' : '#fff',
                  color: currentLayout === 'TB' ? 'white' : '#333',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: currentLayout === 'TB' ? 'bold' : 'normal',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                📊 Vertical
              </button>
              <button 
                onClick={() => onLayout('LR')} 
                style={{ 
                  padding: '8px 12px', 
                  borderRadius: '6px', 
                  border: currentLayout === 'LR' ? '2px solid #2196F3' : '1px solid #ccc',
                  background: currentLayout === 'LR' ? '#2196F3' : '#fff',
                  color: currentLayout === 'LR' ? 'white' : '#333',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: currentLayout === 'LR' ? 'bold' : 'normal',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
              >
                📈 Horizontal
              </button>
            </div>
            
            {currentLayout === 'LR' && (
              <div style={{ 
                borderLeft: '1px solid #eee', 
                paddingLeft: '12px', 
                fontSize: '11px',
                color: '#666'
              }}>
                <span>Timeline Flow</span>
              </div>
            )}
            
            {currentLayout === 'TB' && (
              <div style={{ 
                borderTop: '1px solid #eee', 
                paddingTop: '8px', 
                fontSize: '11px',
                color: '#666',
                textAlign: 'center'
              }}>
                Hierarchical View
              </div>
            )}
          </div>
        </Panel>
        <Panel position="top-left" style={{ background: 'white', padding: '10px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <div style={{ fontSize: '12px' }}>
            <h4 style={{ margin: '0 0 8px 0' }}>Status Legend:</h4>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '4px' }}>
              <div style={{ width: '12px', height: '12px', background: '#4CAF50', borderRadius: '50%' }}></div>
              <span>Completed</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '4px' }}>
              <div style={{ width: '12px', height: '12px', background: '#FF9800', borderRadius: '50%' }}></div>
              <span>In Progress</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <div style={{ width: '12px', height: '12px', background: '#2196F3', borderRadius: '50%' }}></div>
              <span>Pending</span>
            </div>
          </div>
        </Panel>
        <MiniMap 
          style={{ background: 'white', border: '1px solid #ccc' }}
          nodeColor={(node) => {
            if (node.data?.status === 'completed') return '#4CAF50';
            if (node.data?.status === 'in-progress') return '#FF9800';
            return '#2196F3';
          }}
        />
        <Controls style={{ background: 'white', border: '1px solid #ccc' }} />
        <Background color="#ddd" gap={20} size={1} />
      </ReactFlow>
    </div>
  );
};

export default DependencyView;