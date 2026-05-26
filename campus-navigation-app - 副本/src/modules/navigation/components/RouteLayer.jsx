import { Polyline } from "react-leaflet";

export default function RouteLayer({ points }) {
  if (!points || points.length < 2) return null;

  return (
    <Polyline
      positions={points}
      color="blue"
    />
  );
}