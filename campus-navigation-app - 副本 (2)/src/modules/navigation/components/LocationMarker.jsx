export default function LocationMarker({ pos, color, scale }) {
  return (
    <div
      style={{
        position: "absolute",
        left: pos.x * scale - 6,
        top: pos.y * scale - 6,
        width: 12,
        height: 12,
        background: color,
        borderRadius: "50%",
        border: "2px solid white"
      }}
    />
  );
}