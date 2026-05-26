// utils/pathUtils.js

export function convertPathToPoints(pathIds, nodes) {
  return pathIds.map(id => nodes.find(n => n.id === id));
}