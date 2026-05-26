import { useState, useRef, useEffect } from "react";
import campusMap from "../../../assets/maps/campus-map.png";
import { calculateRoute } from "../services/routeService";

export default function MapView() {
  const containerRef = useRef(null);

  const [graph, setGraph] = useState(null);
  const [versions, setVersions] = useState([]);
  const [activeVersionId, setActiveVersionId] = useState(null);

  const [imgSize, setImgSize] = useState({ w: 0, h: 0 });

  const [fitScale, setFitScale] = useState(1);
  const [scale, setScale] = useState(1);

  const [startName, setStartName] = useState("");
  const [endName, setEndName] = useState("");

  const [route, setRoute] = useState([]);
  const [status, setStatus] = useState("");

  // ================= 图片 =================
  useEffect(() => {
    const img = new Image();
    img.src = campusMap;
    img.onload = () => {
      setImgSize({ w: img.naturalWidth, h: img.naturalHeight });
    };
  }, []);

  // ================= 版本加载 =================
  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("MAP_VERSIONS") || "[]");
    setVersions(list);

    if (list.length > 0) {
      loadVersion(list[list.length - 1].id);
    }
  }, []);

  const loadVersion = (id) => {
    const list = JSON.parse(localStorage.getItem("MAP_VERSIONS") || "[]");
    const v = list.find((x) => x.id === id);

    if (!v) return;

    setGraph(v);
    setActiveVersionId(v.id);
    setRoute([]);
    setStatus(`已加载：${v.versionName}`);
  };

  // ================= contain =================
  useEffect(() => {
    const update = () => {
      if (!containerRef.current || !imgSize.w) return;

      const rect = containerRef.current.getBoundingClientRect();

      setFitScale(Math.min(rect.width / imgSize.w, rect.height / imgSize.h));
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [imgSize]);

  const finalScale = fitScale * scale;

  // ================= 坐标 =================
  const getOffset = () => {
    const rect = containerRef.current.getBoundingClientRect();

    return {
      offsetX: (rect.width - imgSize.w * finalScale) / 2,
      offsetY: (rect.height - imgSize.h * finalScale) / 2,
    };
  };

  const toScreen = (n) => {
    const { offsetX, offsetY } = getOffset();
    return {
      x: n.x * finalScale + offsetX,
      y: n.y * finalScale + offsetY,
    };
  };

  // ================= 找建筑 =================
  const findBuilding = (name) =>
    graph?.nodes?.find(
      (n) => n.type === "building" && n.name === name.trim()
    );

  // ================= 路线 =================
  const startNav = () => {
    if (!graph) return;

    const start = findBuilding(startName);
    const end = findBuilding(endName);

    if (!start || !end) {
      setStatus("❌ 找不到建筑");
      setRoute([]);
      return;
    }

    const result = calculateRoute(start.id, end.id, graph);

    const normalized = Array.isArray(result)
      ? result.map((r) => (typeof r === "string" ? r : r.id))
      : [];

    if (!normalized.length) {
      setStatus("❌ 无路径");
      setRoute([]);
      return;
    }

    setRoute(normalized);
    setStatus("✅ 导航成功");
  };

  // ================= 路线节点 =================
  const routeNodes = route
    .map((id) => graph?.nodes?.find((n) => n.id === id))
    .filter(Boolean);

  // ================= 路线层 =================
  const RouteLayer = () => {
    if (routeNodes.length < 2) return null;

    return (
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 9999,
          pointerEvents: "none",
        }}
      >
        {routeNodes.map((n, i) => {
          if (i === 0) return null;

          const prev = routeNodes[i - 1];

          const p1 = toScreen(prev);
          const p2 = toScreen(n);

          return (
            <line
              key={i}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke="red"
              strokeWidth="5"
            />
          );
        })}
      </svg>
    );
  };

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      {/* ================= 工具栏 ================= */}
      <div style={{ padding: 10, background: "#222", color: "#fff" }}>
        <input
          placeholder="起点"
          value={startName}
          onChange={(e) => setStartName(e.target.value)}
        />

        <input
          placeholder="终点"
          value={endName}
          onChange={(e) => setEndName(e.target.value)}
        />

        <button onClick={startNav}>导航</button>

        <span style={{ marginLeft: 10 }}>{status}</span>

        {/* ✅ 版本选择（修复重点） */}
        <select
          value={activeVersionId || ""}
          onChange={(e) => loadVersion(e.target.value)}
          style={{ marginLeft: 10 }}
        >
          <option value="">选择版本</option>
          {versions.map((v) => (
            <option key={v.id} value={v.id}>
              {v.versionName}
            </option>
          ))}
        </select>

        <button onClick={() => setScale((s) => Math.min(2, s + 0.1))}>
          +
        </button>
        <button onClick={() => setScale((s) => Math.max(0.5, s - 0.1))}>
          -
        </button>
      </div>

      {/* ================= 地图 ================= */}
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "calc(100vh - 50px)",
          position: "relative",
          overflow: "hidden",
          background: "#eee",
        }}
      >
        <img
          src={campusMap}
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: imgSize.w * finalScale,
            height: imgSize.h * finalScale,
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
          }}
        />

        <RouteLayer />

        {/* 建筑点 */}
        {graph?.nodes
          ?.filter((n) => n.type === "building")
          .map((n) => {
            const p = toScreen(n);

            return (
              <div
                key={n.id}
                style={{
                  position: "absolute",
                  left: p.x - 6,
                  top: p.y - 6,
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: "green",
                  zIndex: 10,
                }}
              />
            );
          })}

        {/* 名称 */}
        {graph?.nodes
          ?.filter((n) => n.type === "building")
          .map((n) => {
            const p = toScreen(n);

            return (
              <div
                key={n.id + "_label"}
                style={{
                  position: "absolute",
                  left: p.x,
                  top: p.y,
                  transform: "translate(-50%, -120%)",
                  fontSize: 12,
                  background: "#fff",
                  padding: "2px 6px",
                  borderRadius: 4,
                  zIndex: 20,
                }}
              >
                {n.name}
              </div>
            );
          })}
      </div>
    </div>
  );
}