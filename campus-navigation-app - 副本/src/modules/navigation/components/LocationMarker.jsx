import { useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import { getCurrentLocation } from "../services/gpsService";

export default function LocationMarker() {
  const map = useMap();

  useEffect(() => {
    getCurrentLocation().then((pos) => {
      if (!pos) return;
      L.marker([pos.lat, pos.lng]).addTo(map);
    });
  }, [map]);

  return null;
}