import React from "react";

export default function LocationMarker({ pos, color, imgWidth, imgHeight }) {
  const computeScreenPos = () => {
    const container = document
      .querySelector("#map-container")
      ?.getBoundingClientRect();
    if (!container) return { sx: 0, sy: 0 };

    const sx = pos.x / imgWidth * container.width;
    const sy = pos.y / imgHeight * container.height;

    return { sx, sy };
  };

  const { sx, sy } = computeScreenPos();

  return (
    <div
      style={{
        position: "absolute",
        left: sx - 6,
        top: sy - 6,
        width: 12,
        height: 12,
        background: color,
        borderRadius: "50%",
        border: "2px solid white",
        zIndex: 5
      }}
    />
  );
}