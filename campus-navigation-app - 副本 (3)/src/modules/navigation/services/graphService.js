// src/services/graphService.js

let cachedGraph = null;

export async function loadGraph() {
  if (cachedGraph) return cachedGraph;

  try {
    const res = await fetch("/maps/campus-graph.json", { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Graph file not found");
    }

    const data = await res.json();

    // ⭐⭐ 就是这里 — 添加调试输出 ⭐⭐
    console.log("📌 导航端实际加载到的图数据:", data);

    cachedGraph = data;
    return data;

  } catch (err) {
    console.error("❌ Failed to load graph:", err);
    return null;
  }
}

// 旧逻辑保持不变
export function getGraphSync() {
  return cachedGraph;
}

// 兼容老代码的 getGraph()
export function getGraph() {
  return cachedGraph;
}