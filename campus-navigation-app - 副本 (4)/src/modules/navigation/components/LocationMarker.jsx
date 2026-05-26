// src/modules/navigation/components/LocationMarker.jsx
import React from "react";

export default function LocationMarker({ pos, color, imgWidth, imgHeight }) {
  return (
    <div
      style={{
        position: "absolute",
        left: `${(pos.x / imgWidth) * 100}%`,
        top: `${(pos.y / imgHeight) * 100}%`,
        transform: "translate(-50%, -50%)",
        width: 16,
        height: 16,
        borderRadius: "50%",
        background: color,
        border: "2px solid white",
        pointerEvents: "none",
      }}
    ></div>
  );
}