export let nodes = {};
export let edges = [];

export function addNode(id, x, y) {
  nodes[id] = { id, x, y };
}

export function addEdge(from, to, weight = 1) {
  edges.push({ from, to, weight });
}