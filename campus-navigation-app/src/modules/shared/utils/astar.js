import { nodes, edges } from "./graph";

function dist(a, b) {
  return Math.sqrt(
    Math.pow(nodes[a].x - nodes[b].x, 2) +
    Math.pow(nodes[a].y - nodes[b].y, 2)
  );
}

export function astar(start, goal) {
  const open = [start];
  const came = {};
  const g = {};
  const f = {};

  Object.keys(nodes).forEach(n => {
    g[n] = Infinity;
    f[n] = Infinity;
  });

  g[start] = 0;
  f[start] = dist(start, goal);

  while (open.length) {
    let current = open.reduce((a, b) => f[a] < f[b] ? a : b);

    if (current === goal) {
      const path = [];
      while (current) {
        path.unshift(nodes[current]);
        current = came[current];
      }
      return path;
    }

    open.splice(open.indexOf(current), 1);

    edges.forEach(e => {
      if (e.from !== current) return;

      const n = e.to;
      const tg = g[current] + 1;

      if (tg < g[n]) {
        came[n] = current;
        g[n] = tg;
        f[n] = tg + dist(n, goal);

        if (!open.includes(n)) open.push(n);
      }
    });
  }

  return [];
}