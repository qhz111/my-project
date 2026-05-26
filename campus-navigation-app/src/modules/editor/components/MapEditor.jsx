import { useState, useRef, useEffect } from "react";
import campusMap from "../../../assets/maps/campus-map.png";

export default function MapEditor() {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  const [mode, setMode] = useState("road");
  const [selectedNode, setSelectedNode] = useState(null);

  const [scale, setScale] = useState(1);
  const [fitScale, setFitScale] = useState(1);

  const [showNamePanel, setShowNamePanel] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [editingNode, setEditingNode] = useState(null);

  // ================= 版本系统 =================
  const [versionName, setVersionName] = useState("未命名地图");
  const [versions, setVersions] = useState([]);
  const [currentVersionId, setCurrentVersionId] = useState(null);

  const wrapperRef = useRef(null);
  const [imgSize, setImgSize] = useState({ w: 0, h: 0 });

  // ================= 图片尺寸 =================
  useEffect(() => {
    const img = new Image();
    img.src = campusMap;
    img.onload = () => {
      setImgSize({ w: img.naturalWidth, h: img.naturalHeight });
    };
  }, []);

  // ================= 读取版本 =================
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

    setNodes(v.nodes || []);
    setEdges(v.edges || []);
    setVersionName(v.versionName || "未命名地图");
    setCurrentVersionId(v.id);

    setSelectedNode(null);
    setEditingNode(null);
  };

  // ================= contain 自适应 =================
  useEffect(() => {
    const update = () => {
      if (!wrapperRef.current || imgSize.w === 0) return;

      const rect = wrapperRef.current.getBoundingClientRect();
      const fit = Math.min(rect.width / imgSize.w, rect.height / imgSize.h);
      setFitScale(fit);
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [imgSize]);

  const finalScale = fitScale * scale;

  // ================= 居中偏移 =================
  const getOffset = () => {
    const rect = wrapperRef.current.getBoundingClientRect();
    return {
      offsetX: (rect.width - imgSize.w * finalScale) / 2,
      offsetY: (rect.height - imgSize.h * finalScale) / 2,
    };
  };

  // ================= 屏幕->图坐标 =================
  const getPos = (e) => {
    const rect = wrapperRef.current.getBoundingClientRect();
    const { offsetX, offsetY } = getOffset();

    return {
      x: (e.clientX - rect.left - offsetX) / finalScale,
      y: (e.clientY - rect.top - offsetY) / finalScale,
    };
  };

  // ================= 创建节点 =================
  const handleMapClick = (e) => {
    if (mode !== "road") return;

    const pos = getPos(e);

    const newNode = {
      id: "N" + Date.now(),
      x: pos.x,
      y: pos.y,
      type: "road",
    };

    if (selectedNode) {
      setEdges((prev) => [...prev, { from: selectedNode, to: newNode.id }]);
    }

    setNodes((prev) => [...prev, newNode]);
    setSelectedNode(newNode.id);
  };

  // ================= 选中 =================
  const selectNode = (e, id) => {
    e.stopPropagation();
    setSelectedNode(id);

    const node = nodes.find((n) => n.id === id);

    if (node?.type === "building") {
      setNameInput(node.name || "");
      setEditingNode(id);
      setShowNamePanel(true);
    } else {
      setEditingNode(null);
    }
  };

  // ================= 建筑编辑 =================
  const openBuilding = () => {
    if (!selectedNode) return;

    const node = nodes.find((n) => n.id === selectedNode);
    setNameInput(node?.name || "");
    setEditingNode(selectedNode);
    setShowNamePanel(true);
  };

  const confirmBuilding = () => {
    if (!nameInput.trim()) return;

    setNodes((prev) =>
      prev.map((n) =>
        n.id === editingNode
          ? { ...n, type: "building", name: nameInput }
          : n
      )
    );

    setShowNamePanel(false);
    setEditingNode(null);
  };

  // ================= 删除 =================
  const deleteNode = () => {
    setNodes((p) => p.filter((n) => n.id !== selectedNode));
    setEdges((p) =>
      p.filter((e) => e.from !== selectedNode && e.to !== selectedNode)
    );
    setSelectedNode(null);
  };

  // ================= 缩放 =================
  const zoomIn = () => setScale((s) => Math.min(3, s + 0.1));
  const zoomOut = () => setScale((s) => Math.max(0.3, s - 0.1));

  // ================= 保存版本 =================
  const saveVersion = () => {
    const list = JSON.parse(localStorage.getItem("MAP_VERSIONS") || "[]");

    const data = {
      id: currentVersionId || "MAP_" + Date.now(),
      versionName,
      createdAt: Date.now(),
      nodes,
      edges,
    };

    const index = list.findIndex((v) => v.id === data.id);

    if (index >= 0) list[index] = data;
    else list.push(data);

    localStorage.setItem("MAP_VERSIONS", JSON.stringify(list));

    setVersions([...list]);
    setCurrentVersionId(data.id);

    alert("保存成功 ✔");
  };

  // ================= 导入 =================
  const importGraph = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      const data = JSON.parse(event.target.result);
      setNodes(data.nodes || []);
      setEdges(data.edges || []);
    };

    reader.readAsText(file);
  };

  // ================= 屏幕坐标 =================
  const toScreen = (n) => {
    const { offsetX, offsetY } = getOffset();

    return {
      x: n.x * finalScale + offsetX,
      y: n.y * finalScale + offsetY,
    };
  };

  // ================= 连线 =================
  const renderEdges = () =>
    edges.map((e, i) => {
      const from = nodes.find((n) => n.id === e.from);
      const to = nodes.find((n) => n.id === e.to);
      if (!from || !to) return null;

      const f = toScreen(from);
      const t = toScreen(to);

      return (
        <line
          key={i}
          x1={f.x}
          y1={f.y}
          x2={t.x}
          y2={t.y}
          stroke="blue"
          strokeWidth="2"
        />
      );
    });

  // ================= 当前版本名显示 =================
  const currentVersionLabel =
    versions.find((v) => v.id === currentVersionId)?.versionName || "未保存版本";

  return (
    <div>

      {/* ================= 工具栏 ================= */}
      <div style={{ padding: 10, background: "#222", color: "#fff" }}>
        <span style={{ marginRight: 10 }}>
          当前版本：{currentVersionLabel}
        </span>

        <select
          value={currentVersionId || ""}
          onChange={(e) => loadVersion(e.target.value)}
        >
          <option value="">选择版本</option>
          {versions.map((v) => (
            <option key={v.id} value={v.id}>
              {v.versionName}
            </option>
          ))}
        </select>

        <input
          value={versionName}
          onChange={(e) => setVersionName(e.target.value)}
          style={{ marginLeft: 10 }}
        />

        <button onClick={saveVersion}>💾 保存</button>

        <button onClick={() => setMode("road")}>道路</button>
        <button onClick={openBuilding}>建筑</button>

        <button onClick={deleteNode}>删除</button>

        <button onClick={zoomIn}>➕</button>
        <button onClick={zoomOut}>➖</button>

        <label>
          导入
          <input type="file" onChange={importGraph} hidden />
        </label>
      </div>

      {/* ================= 建筑编辑 ================= */}
      {showNamePanel && (
        <div style={{ padding: 10, background: "#eee" }}>
          建筑名称：
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
          />
          <button onClick={confirmBuilding}>保存</button>
        </div>
      )}

      {/* ================= 地图 ================= */}
      <div
        ref={wrapperRef}
        onClick={handleMapClick}
        style={{
          width: "100vw",
          height: "100vh",
          position: "relative",
          overflow: "hidden",
          background: "#f2f2f2",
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

        <svg
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          {renderEdges()}
        </svg>

        {/* ================= 节点 ================= */}
        {nodes.map((n) => {
          const p = toScreen(n);

          return (
            <div
              key={n.id}
              onClick={(e) => selectNode(e, n.id)}
              style={{
                position: "absolute",
                left: p.x - 6,
                top: p.y - 6,
                width: 12,
                height: 12,
                borderRadius: "50%",
                background:
                  n.type === "building"
                    ? "green"
                    : n.id === selectedNode
                    ? "red"
                    : "orange",
                zIndex: 10,
              }}
            />
          );
        })}

        {/* ================= 建筑名称（已强化稳定显示） ================= */}
        {nodes.map((n) => {
          if (n.type !== "building" || !n.name) return null;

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
                background: "rgba(255,255,255,0.95)",
                padding: "2px 6px",
                borderRadius: 4,
                pointerEvents: "none",
                whiteSpace: "nowrap",
                zIndex: 30, // ⭐ 保证最上层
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