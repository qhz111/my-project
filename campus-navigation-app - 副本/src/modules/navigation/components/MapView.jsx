import React, { useState } from "react";
import campusMap from "../../../assets/maps/campus-map.png";

export default function MapView() {
  const [scale, setScale] = useState(1);

  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);

  const zoomIn = () => setScale(s => Math.min(2, s + 0.1));
  const zoomOut = () => setScale(s => Math.max(0.5, s - 0.1));

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / scale;
    const y = (e.clientY - rect.top) / scale;

    if (!start) setStart({ x, y });
    else if (!end) setEnd({ x, y });
    else {
      setStart({ x, y });
      setEnd(null);
    }
  };

  return (
    <div>

      {/* ================= 控制栏 ================= */}
      <div style={{ padding: 10, background: "#222", color: "#fff" }}>
        <button onClick={zoomIn}>➕放大</button>
        <button onClick={zoomOut}>➖缩小</button>
        <span style={{ marginLeft: 10 }}>
          scale: {scale.toFixed(2)}
        </span>
      </div>

      {/* ================= 地图 ================= */}
      <div
        onClick={handleClick}
        style={{
          width: "100%",
          height: "600px",
          position: "relative",
          overflow: "hidden"
        }}
      >

        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
            width: "100%",
            height: "100%",
            backgroundImage: `url(${campusMap})`,
            backgroundSize: "cover",
            position: "absolute"
          }}
        />

        {/* 起点 */}
        {start && (
          <div style={{
            position: "absolute",
            left: start.x * scale - 5,
            top: start.y * scale - 5,
            width: 10,
            height: 10,
            background: "green",
            borderRadius: "50%"
          }} />
        )}

        {/* 终点 */}
        {end && (
          <div style={{
            position: "absolute",
            left: end.x * scale - 5,
            top: end.y * scale - 5,
            width: 10,
            height: 10,
            background: "red",
            borderRadius: "50%"
          }} />
        )}

      </div>
    </div>
  );
}