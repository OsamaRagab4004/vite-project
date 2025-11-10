import { Position, Node } from 'reactflow';

// This helper function returns the intersection point
// of the line between the center of the intersectionNode and the target node
function getNodeIntersection(intersectionNode: Node, targetNode: Node) {
  const {
    width: intersectionNodeWidth,
    height: intersectionNodeHeight,
    positionAbsolute: intersectionNodePosition,
  } = intersectionNode;
  const targetPosition = targetNode.positionAbsolute;

  const w = intersectionNodeWidth! / 2;
  const h = intersectionNodeHeight! / 2;

  const x2 = intersectionNodePosition!.x + w;
  const y2 = intersectionNodePosition!.y + h;
  const x1 = targetPosition!.x + targetNode.width! / 2;
  const y1 = targetPosition!.y + targetNode.height! / 2;

  const xx1 = (x1 - x2) / (2 * w) - (y1 - y2) / (2 * h);
  const yy1 = (x1 - x2) / (2 * w) + (y1 - y2) / (2 * h);
  const a = 1 / (Math.abs(xx1) + Math.abs(yy1));
  const xx3 = a * xx1;
  const yy3 = a * yy1;
  const x = w * (xx3 + yy3) + x2;
  const y = h * (-xx3 + yy3) + y2;

  return { x, y };
}

// Returns the position (top,right,bottom or left) passed node relative to intersectionNode
function getHandlePosition(node: Node, intersectionNode: Node) {
  const n = { ...node.positionAbsolute, ...node };
  const nx = n.x! + n.width! / 2;
  const ny = n.y! + n.height! / 2;
  const px = intersectionNode.positionAbsolute!.x + intersectionNode.width! / 2;
  const py = intersectionNode.positionAbsolute!.y + intersectionNode.height! / 2;

  const x = nx - px;
  const y = ny - py;

  if (Math.abs(x) > Math.abs(y)) {
    return x > 0 ? Position.Right : Position.Left;
  } else {
    return y > 0 ? Position.Bottom : Position.Top;
  }
}

export function getClosestHandle(sourceNode: Node, targetNode: Node) {
  const sourceIntersectionPoint = getNodeIntersection(sourceNode, targetNode);
  const targetIntersectionPoint = getNodeIntersection(targetNode, sourceNode);

  const sourcePos = getHandlePosition(sourceNode, targetNode);
  const targetPos = getHandlePosition(targetNode, sourceNode);

  return {
    sx: sourceIntersectionPoint.x,
    sy: sourceIntersectionPoint.y,
    tx: targetIntersectionPoint.x,
    ty: targetIntersectionPoint.y,
    sourcePos,
    targetPos,
  };
}