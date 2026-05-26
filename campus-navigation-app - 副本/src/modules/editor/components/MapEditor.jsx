import React, { useState, useRef } from "react";
import campusMap from "../../../assets/maps/campus-map.png";

export default function MapEditor() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const [mode, setMode] = useState("road");

  const [selectedNode, setSelectedNode] = useState(null);

  const [nameInput, setNameInput] = useState("");
  const [showNamePanel, setShowNamePanel] = useState(false);

  const [scale, setScale] = useState(1);

  const mapRef = useRef(null);

  // =========================
  // 📌 坐标
  // =========================
  const getPos = (e) => {
    const rect = mapRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / scale,
      y: (e.clientY - rect.top) / scale
    };
  };

  // =========================
  // 🛣 创建道路节点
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
      setEdges(prev => [
        ...prev,
        { from: selectedNode, to: newNode.id }
      ]);
    }

    setNodes(prev => [...prev, newNode]);
    setSelectedNode(newNode.id);
  };

  // =========================
  // 🎯 选中节点（彻底稳定版）
  // =========================
  const selectNode = (e, id) => {
    e.stopPropagation(); // 防止冒泡到地图
    setSelectedNode(id);
  };

  // =========================
  // 🏗 打开命名面板（关键修复）
  // =========================
  const openBuildingPanel = () => {
    if (!selectedNode) {
      alert("请先选择节点");
      return;
    }

    setShowNamePanel(true);
  };

  // =========================
  // ✅ 确认建筑
  // =========================
  const confirmBuilding = () => {
    if (!nameInput.trim()) {
      alert("请输入名称");
      return;
    }

    setNodes(prev =>
      prev.map(n =>
        n.id === selectedNode
          ? { ...n, type: "building", name: nameInput }
          : n
      )
    );

    setNameInput("");
    setShowNamePanel(false);
  };

  // =========================
  // 🗑 删除
  // =========================
  const deleteNode = () => {
    if (!selectedNode) return;

    setNodes(prev => prev.filter(n => n.id !== selectedNode));
    setEdges(prev =>
      prev.filter(e => e.from !== selectedNode && e.to !== selectedNode)
    );

    setSelectedNode(null);
  };

  // =========================
  // 🧭 取消选中
  // =========================
  const clearSelect = () => {
    setSelectedNode(null);
  };

  // =========================
  // ➕ 缩放
  // =========================
  const zoomIn = () => setScale(s => Math.min(2, s + 0.1));
  const zoomOut = () => setScale(s => Math.max(0.5, s - 0.1));

  // =========================
  // 🛣 边
  // =========================
  const renderEdges = () => {
    return edges.map((e, i) => {
      const from = nodes.find(n => n.id === e.from);
      const to = nodes.find(n => n.id === e.to);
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
  };

  return (
    <div>

      {/* ================= 工具栏 ================= */}
      <div style={{ padding: 10, background: "#222", color: "#fff" }}>
        <button onClick={() => setMode("road")}>🛣 道路</button>
        <button onClick={() => setMode("building")}>🏗 建筑</button>

        <button onClick={openBuildingPanel} style={{ marginLeft: 10 }}>
          转建筑
        </button>

        <button onClick={deleteNode} style={{ marginLeft: 10, background: "red", color: "#fff" }}>
          删除
        </button>

        <button onClick={clearSelect} style={{ marginLeft: 10 }}>
          取消选中
        </button>

        <button onClick={zoomIn}>➕</button>
        <button onClick={zoomOut}>➖</button>

        <span style={{ marginLeft: 10 }}>
          选中: {selectedNode || "无"}
        </span>
      </div>

      {/* ================= 🆕 命名面板 ================= */}
      {showNamePanel && (
        <div style={{ padding: 10, background: "#f5f5f5" }}>
          🏗 建筑名称：
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="请输入名称"
            style={{ marginLeft: 10 }}
          />

          <button onClick={confirmBuilding} style={{ marginLeft: 10 }}>
            确认
          </button>
        </div>
      )}

      {/* ================= 地图 ================= */}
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

        {/* 背景 */}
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

        {/* 边 */}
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
        {nodes.map(n => (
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
                zIndex: 10,
                cursor: "pointer"
              }}
            />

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