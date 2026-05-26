import { useState, useRef } from "react";
import campusMap from "../../../assets/maps/campus-map.png";

export default function MapEditor() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const [mode, setMode] = useState("road");
  const [selectedNode, setSelectedNode] = useState(null);

  const [scale, setScale] = useState(1);

  const [showNamePanel, setShowNamePanel] = useState(false);
  const [nameInput, setNameInput] = useState("");

  const mapRef = useRef(null);

  // =========================
  // 📌 坐标转换
  // =========================
  const getPos = (e) => {
    const rect = mapRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / scale,
      y: (e.clientY - rect.top) / scale
    };
  };

  // =========================
  // 🛣 画道路节点
  // =========================
  const handleMapClick = (e) => {
    if (mode !== "road") return;

    const { x, y } = getPos(e);

    const newNode = {
      id: "N" + Date.now(),
      x,
      y,
      type: "road"
    };

    if (selectedNode) {
      setEdges((prev) => [
        ...prev,
        { from: selectedNode, to: newNode.id }
      ]);
    }

    setNodes((prev) => [...prev, newNode]);
    setSelectedNode(newNode.id);
  };

  // =========================
  // 🎯 选中节点
  // =========================
  const selectNode = (e, id) => {
    e.stopPropagation();
    setSelectedNode(id);
  };

  // =========================
  // 🏗 打开建筑命名
  // =========================
  const openBuilding = () => {
    if (!selectedNode) {
      alert("请先选择节点");
      return;
    }
    setShowNamePanel(true);
  };

  // =========================
  // ✅ 确认建筑名称
  // =========================
  const confirmBuilding = () => {
    if (!nameInput.trim()) return;

    setNodes((prev) =>
      prev.map((n) =>
        n.id === selectedNode
          ? { ...n, type: "building", name: nameInput }
          : n
      )
    );

    setNameInput("");
    setShowNamePanel(false);
  };

  // =========================
  // 🗑 删除节点
  // =========================
  const deleteNode = () => {
    if (!selectedNode) return;

    setNodes((prev) => prev.filter((n) => n.id !== selectedNode));

    setEdges((prev) =>
      prev.filter(
        (e) => e.from !== selectedNode && e.to !== selectedNode
      )
    );

    setSelectedNode(null);
  };

  // =========================
  // ➕ ➖ 缩放
  // =========================
  const zoomIn = () => setScale((s) => Math.min(2, s + 0.1));
  const zoomOut = () => setScale((s) => Math.max(0.5, s - 0.1));

  // =========================
  // 📤 导出 JSON（核心功能）
  // =========================
  const exportGraph = () => {
    const data = { nodes, edges };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "campus-graph.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  // =========================
  // 📥 导入 JSON
  // =========================
  const importGraph = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const data = JSON.parse(event.target.result);
      setNodes(data.nodes || []);
      setEdges(data.edges || []);
      setSelectedNode(null);
    };

    reader.readAsText(file);
  };

  // =========================
  // 🛣 渲染边（道路）
  // =========================
  const renderEdges = () =>
    edges.map((e, i) => {
      const from = nodes.find((n) => n.id === e.from);
      const to = nodes.find((n) => n.id === e.to);

      if (!from || !to) return null;

      return (
        <line
          key={i}
          x1={from.x}
          y1={from.y}
          x2={to.x}
          y2={to.y}
          stroke="blue"
          strokeWidth="2"
        />
      );
    });

  return (
    <div>

      {/* ================= 工具栏 ================= */}
      <div style={{ padding: 10, background: "#222", color: "#fff" }}>
        <button onClick={() => setMode("road")}>🛣 道路模式</button>

        <button onClick={openBuilding}>🏗 设置建筑</button>

        <button
          onClick={deleteNode}
          style={{ marginLeft: 10, background: "red" }}
        >
          删除节点
        </button>

        <button onClick={zoomIn}>➕ 放大</button>
        <button onClick={zoomOut}>➖ 缩小</button>

        <button onClick={exportGraph} style={{ marginLeft: 10 }}>
          📤 导出地图
        </button>

        <label style={{ marginLeft: 10 }}>
          📥 导入地图
          <input
            type="file"
            onChange={importGraph}
            style={{ display: "none" }}
          />
        </label>

        <span style={{ marginLeft: 10 }}>
          选中节点：{selectedNode || "无"}
        </span>
      </div>

      {/* ================= 建筑命名面板 ================= */}
      {showNamePanel && (
        <div style={{ padding: 10, background: "#eee" }}>
          建筑名称：
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            style={{ marginLeft: 10 }}
          />
          <button onClick={confirmBuilding} style={{ marginLeft: 10 }}>
            确认
          </button>
        </div>
      )}

      {/* ================= 地图画布 ================= */}
      <div
        ref={mapRef}
        onClick={handleMapClick}
        style={{
          width: "100%",
          height: "600px",
          position: "relative",
          border: "1px solid #ccc",
          overflow: "hidden"
        }}
      >
        {/* 背景地图 */}
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
            width: "100%",
            height: "100%",
            backgroundImage: `url(${campusMap})`,
            backgroundSize: "cover",
            position: "absolute",
            pointerEvents: "none"
          }}
        />

        {/* 边（道路） */}
        <svg
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
            pointerEvents: "none"
          }}
        >
          {renderEdges()}
        </svg>

        {/* 节点 */}
        {nodes.map((n) => (
          <div key={n.id}>
            <div
              onClick={(e) => selectNode(e, n.id)}
              style={{
                position: "absolute",
                left: n.x * scale - 6,
                top: n.y * scale - 6,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background:
                  n.type === "building"
                    ? "green"
                    : n.id === selectedNode
                    ? "red"
                    : "orange",
                border: n.id === selectedNode ? "2px solid black" : "none",
                cursor: "pointer"
              }}
            />

            {/* 建筑名称 */}
            {n.type === "building" && n.name && (
              <div
                style={{
                  position: "absolute",
                  left: n.x * scale + 10,
                  top: n.y * scale - 10,
                  fontSize: 12,
                  background: "white"
                }}
              >
                {n.name}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}