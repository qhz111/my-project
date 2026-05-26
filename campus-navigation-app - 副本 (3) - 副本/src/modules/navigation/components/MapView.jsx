import { useState, useRef } from "react";
import campusMap from "../../../assets/maps/campus-map.png";
import RouteLayer from "./RouteLayer";
import LocationMarker from "./LocationMarker";
import { calculateRoute } from "../services/routeService";
import { getGraph } from "../services/graphService";

// ⭐ 必须填写你的原始地图像素大小
// 打开 campus-map.png → 查看实际尺寸
const IMG_WIDTH = 3000;   
const IMG_HEIGHT = 2000;  

export default function MapView() {
  const containerRef = useRef(null);

  const [scale, setScale] = useState(1);
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [route, setRoute] = useState(null);

  const graph = getGraph();

  // ====================== 📌 屏幕 → 原图坐标 ======================
  const getImageCoords = (e) => {
    const rect = containerRef.current.getBoundingClientRect();

    const displayWidth = rect.width;
    const displayHeight = rect.height;

    const scaleX = IMG_WIDTH / displayWidth;
    const scaleY = IMG_HEIGHT / displayHeight;

    const rawX = (e.clientX - rect.left) * scaleX;
    const rawY = (e.clientY - rect.top) * scaleY;

    return { x: rawX, y: rawY };
  };

  // ====================== 📌 找最近节点 ======================
  const findClosestNode = (pt) =>
    graph.nodes.reduce((a, b) =>
      Math.hypot(pt.x - a.x, pt.y - a.y) <
      Math.hypot(pt.x - b.x, pt.y - b.y)
        ? a
        : b
    );

  // ====================== 📌 地图点击 ======================
  const handleClick = (e) => {
    const point = getImageCoords(e);

    if (!start) {
      setStart(point);
      return;
    }

    if (!end) {
      const s = findClosestNode(start);
      const t = findClosestNode(point);
      const path = calculateRoute(s.id, t.id);

      setEnd(point);
      setRoute(path);
      return;
    }

    // 重置
    setStart(point);
    setEnd(null);
    setRoute(null);
  };

  return (
    <div>
      {/* 工具栏 */}
      <div style={{ padding: 10, background: "#222", color: "#fff" }}>
        <button onClick={() => setScale((s) => Math.min(2, s + 0.1))}>
          ➕ 放大
        </button>
        <button onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}>
          ➖ 缩小
        </button>
        <span style={{ marginLeft: 10 }}>
          scale: {scale.toFixed(2)}
        </span>
      </div>

      {/* ⭐ 地图区域 */}
      <div
        id="map-container"
        ref={containerRef}
        onClick={handleClick}
        style={{
          width: "100%",
          height: "600px",
          position: "relative",
          overflow: "hidden",
          border: "1px solid #ccc",
          background: "#eee",
        }}
      >
        {/* 地图本体（contain 保证不变形/不裁切） */}
        <img
          src={campusMap}
          alt="map"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
            pointerEvents: "none",
          }}
        />

        {/* 路径层（内部基于原图坐标） */}
        {route && (
          <RouteLayer
            path={route}
            imgWidth={IMG_WIDTH}
            imgHeight={IMG_HEIGHT}
          />
        )}

        {/* 起点 & 终点 */}
        {start && (
          <LocationMarker
            pos={start}
            color="green"
            imgWidth={IMG_WIDTH}
            imgHeight={IMG_HEIGHT}
          />
        )}

        {end && (
          <LocationMarker
            pos={end}
            color="red"
            imgWidth={IMG_WIDTH}
            imgHeight={IMG_HEIGHT}
          />
        )}
      </div>
    </div>
  );
}