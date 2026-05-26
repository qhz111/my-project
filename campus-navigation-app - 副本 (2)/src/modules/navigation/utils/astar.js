// utils/astar.js

export function findPath(nodes, edges, startId, endId) {
  const graph = {};

  nodes.forEach(n => {
    graph[n.id] = {
      ...n,
      neighbors: edges
        .filter(e => e.from === n.id || e.to === n.id)
        .map(e => (e.from === n.id ? e.to : e.from))
    };
  });

  const open = new Set([startId]);
  const cameFrom = {};
  const gScore = {};
  const fScore = {};

  nodes.forEach(n => {
    gScore[n.id] = Infinity;
    fScore[n.id] = Infinity;
  });
  gScore[startId] = 0;

  const h = (a, b) => {
    const A = graph[a], B = graph[b];
    return Math.sqrt((A.x - B.x) ** 2 + (A.y - B.y) ** 2);
  };

  fScore[startId] = h(startId, endId);

  while (open.size > 0) {
    let current = [...open].reduce((a, b) =>
      fScore[a] < fScore[b] ? a : b
    );

    if (current === endId) {
      const path = [];
      while (current) {
        path.unshift(current);
        current = cameFrom[current];
      }
      return path;
    }

    open.delete(current);

    graph[current].neighbors.forEach(n => {
      const tentative = gScore[current] + h(current, n);

      if (tentative < gScore[n]) {
        cameFrom[n] = current;
        gScore[n] = tentative;
        fScore[n] = tentative + h(n, endId);
        open.add(n);
      }
    });
  }

  return null;
}