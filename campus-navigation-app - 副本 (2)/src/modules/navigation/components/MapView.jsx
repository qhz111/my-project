import { useState } from "react";
import campusMap from "../../../assets/maps/campus-map.png";
import RouteLayer from "./RouteLayer";
import LocationMarker from "./LocationMarker";
import { calculateRoute } from "../services/routeService";
import { getGraph } from "../services/graphService";

export default function MapView() {
  const [scale, setScale] = useState(1);

  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [route, setRoute] = useState(null);

  const graph = getGraph();

  const zoomIn = () => setScale((s) => Math.min(2, s + 0.1));
  const zoomOut = () => setScale((s) => Math.max(0.5, s - 0.1));

  const findClosestNode = (pos) =>
    graph.nodes.reduce((a, b) =>
      Math.hypot(pos.x - a.x, pos.y - a.y) <
      Math.hypot(pos.x - b.x, pos.y - b.y)
        ? a
        : b
    );

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / scale;
    const y = (e.clientY - rect.top) / scale;
    const point = { x, y };

    // Step 1: pick start point
    if (!start) {
      setStart(point);
      return;
    }

    // Step 2: pick end point and compute route
    if (!end) {
      setEnd(point);

      const s = findClosestNode(start);
      const t = findClosestNode(point);

      const path = calculateRoute(s.id, t.id);
      setRoute(path);
      return;
    }

    // Step 3: reset and pick new start
    setStart(point);
    setEnd(null);
    setRoute(null);
  };

  return (
    <div>
      {/* 控制栏 */}
      <div style={{ padding: 10, background: "#222", color: "#fff" }}>
        <button onClick={zoomIn}>➕ 放大</button>
        <button onClick={zoomOut}>➖ 缩小</button>
        <span style={{ marginLeft: 10 }}>scale: {scale.toFixed(2)}</span>
      </div>

      {/* 地图区域 */}
      <div
        onClick={handleClick}
        style={{
          width: "100%",
          height: "600px",
          position: "relative",
          overflow: "hidden"
        }}
      >
        {/* 底图 */}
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

        {/* 路径层 */}
        {route && <RouteLayer path={route} scale={scale} />}

        {/* 起点 */}
        {start && (
          <LocationMarker pos={start} color="green" scale={scale} />
        )}

        {/* 终点 */}
        {end && (
          <LocationMarker pos={end} color="red" scale={scale} />
        )}
      </div>
    </div>
  );
}