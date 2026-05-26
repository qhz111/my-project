export let nodes = {};
export let edges = [];

export function resetGraph() {
  nodes = {};
  edges = [];
}

export function addNode(id, x, y) {
  nodes[id] = { id, x, y };
}

export function addEdge(from, to) {
  edges.push({ from, to, weight: 1 });
}