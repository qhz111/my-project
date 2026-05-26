import React, { useRef, useEffect } from "react";

export default function RouteLayer({ path, imgWidth, imgHeight }) {
  const svgRef = useRef(null);

  const computeScreenPos = (x, y) => {
    if (!svgRef.current) return { sx: 0, sy: 0 };

    const rect = svgRef.current.getBoundingClientRect();

    const sx = x / imgWidth * rect.width;
    const sy = y / imgHeight * rect.height;

    return { sx, sy };
  };

  return (
    <svg
      ref={svgRef}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none"
      }}
    >
      {path && path.length > 1 && (
        <polyline
          fill="none"
          stroke="blue"
          strokeWidth="4"
          points={path
            .map((p) => {
              const { sx, sy } = computeScreenPos(p.x, p.y);
              return `${sx},${sy}`;
            })
            .join(" ")}
        />
      )}
    </svg>
  );
}