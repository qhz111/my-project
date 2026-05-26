// src/modules/navigation/components/RouteLayer.jsx
import React, { useRef } from "react";

export default function RouteLayer({ path, imgWidth, imgHeight }) {
  const svgRef = useRef(null);

  // 将逻辑坐标转换为屏幕坐标
  const convert = (x, y) => {
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return { sx: 0, sy: 0 };

    return {
      sx: (x / imgWidth) * rect.width,
      sy: (y / imgHeight) * rect.height,
    };
  };

  return (
    <svg
      ref={svgRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      {path && path.length > 1 && (
        <polyline
          fill="none"
          stroke="red"
          strokeWidth={6}
          strokeLinejoin="round"
          strokeLinecap="round"
          points={path
            .map((p) => {
              const { sx, sy } = convert(p.x, p.y);
              return `${sx},${sy}`;
            })
            .join(" ")}
        />
      )}
    </svg>
  );
}