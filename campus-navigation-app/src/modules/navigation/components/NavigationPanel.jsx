export default function NavigationPanel({ onClear, onZoomIn, onZoomOut, scale }) {
  return (
    <div style={{ padding: 10, background: "#222", color: "#fff" }}>
      <button onClick={onZoomIn}>➕放大</button>
      <button onClick={onZoomOut}>➖缩小</button>
      <button onClick={onClear} style={{ marginLeft: 10 }}>
        ❌ 清除路径
      </button>
      <span style={{ marginLeft: 10 }}>
        scale: {scale.toFixed(2)}
      </span>
    </div>
  );
}