// services/routeService.js

import { findPath } from "../utils/astar";
import { getGraph } from "./graphService";
import { convertPathToPoints } from "../utils/pathUtils";

export function calculateRoute(startNodeId, endNodeId, externalGraph = null) {
  // ⭐ 如果传入 graph，则优先使用（兼容你新的 MapView）
  const graph = externalGraph || getGraph();
  const { nodes, edges } = graph;

  const rawPath = findPath(nodes, edges, startNodeId, endNodeId);

  if (!rawPath) return null;

  return convertPathToPoints(rawPath, nodes);
}