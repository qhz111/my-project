import { nodes, edges } from "./graph";

export function heuristic(a, b) {
  return Math.sqrt(
    Math.pow(nodes[a].x - nodes[b].x, 2) +
    Math.pow(nodes[a].y - nodes[b].y, 2)
  );
}

export function astar(start, goal) {
  const openSet = [start];
  const cameFrom = {};

  const gScore = {};
  const fScore = {};

  Object.keys(nodes).forEach(n => {
    gScore[n] = Infinity;
    fScore[n] = Infinity;
  });

  gScore[start] = 0;
  fScore[start] = heuristic(start, goal);

  while (openSet.length > 0) {
    let current = openSet.reduce((a, b) =>
      fScore[a] < fScore[b] ? a : b
    );

    if (current === goal) {
      const path = [];
      while (current) {
        path.unshift(nodes[current]);
        current = cameFrom[current];
      }
      return path;
    }

    openSet.splice(openSet.indexOf(current), 1);

    edges.forEach(edge => {
      if (edge.from !== current) return;

      const neighbor = edge.to;
      const tentativeG = gScore[current] + edge.weight;

      if (tentativeG < gScore[neighbor]) {
        cameFrom[neighbor] = current;
        gScore[neighbor] = tentativeG;
        fScore[neighbor] =
          tentativeG + heuristic(neighbor, goal);

        if (!openSet.includes(neighbor)) {
          openSet.push(neighbor);
        }
      }
    });
  }

  return [];
}