import { ConnectionLineComponentProps, getStraightPath } from 'reactflow';
import { getClosestHandle } from './utils';

function FloatingConnectionLine({ fromX, fromY, toX, toY, fromNode }: ConnectionLineComponentProps) {

  if (!fromNode) {
    // fallback to a straight line
    const [edgePath] = getStraightPath({
      sourceX: fromX,
      sourceY: fromY,
      targetX: toX,
      targetY: toY,
    });

    return (
      <g>
        <path fill="none" stroke="#222" strokeWidth={1.5} className="animated" d={edgePath} />
        <circle cx={toX} cy={toY} fill="#fff" r={3} stroke="#222" strokeWidth={1.5} />
      </g>
    );
  }

  // Create a temporary target node for calculations
  const tempTargetNode = {
    id: 'temp-target',
    position: { x: toX - 50, y: toY - 25 },
    positionAbsolute: { x: toX - 50, y: toY - 25 },
    width: 100,
    height: 50,
    data: {},
    type: 'default',
  };

  const { sx, sy } = getClosestHandle(fromNode, tempTargetNode);

  const [edgePath] = getStraightPath({
    sourceX: sx,
    sourceY: sy,
    targetX: toX,
    targetY: toY,
  });

  return (
    <g>
      <path fill="none" stroke="#222" strokeWidth={1.5} className="animated" d={edgePath} />
      <circle cx={toX} cy={toY} fill="#fff" r={3} stroke="#222" strokeWidth={1.5} />
    </g>
  );
}

export default FloatingConnectionLine;