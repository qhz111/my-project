export default function RouteLayer({ path, scale }) {
  return (
    <svg
      style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        transform: `scale(${scale})`,
        transformOrigin: "0 0",
        pointerEvents: "none",
      }}
    >
      {path.map((p, i) => {
        if (i === 0) return null;
        const prev = path[i - 1];

        return (
          <line
            key={i}
            x1={prev.x}
            y1={prev.y}
            x2={p.x}
            y2={p.y}
            stroke="blue"
            strokeWidth={4}
          />
        );
      })}
    </svg>
  );
}