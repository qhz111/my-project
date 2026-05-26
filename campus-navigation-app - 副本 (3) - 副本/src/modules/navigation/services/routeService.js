// services/routeService.js

import { findPath } from "../utils/astar";
import { getGraph } from "./graphService";
import { convertPathToPoints } from "../utils/pathUtils";

export function calculateRoute(startNodeId, endNodeId) {
  const graph = getGraph();
  const { nodes, edges } = graph;

  const rawPath = findPath(nodes, edges, startNodeId, endNodeId);

  if (!rawPath) return null;

  return convertPathToPoints(rawPath, nodes);
}