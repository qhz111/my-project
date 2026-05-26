export function getRoute(start, end) {
  return [
    [start.lat, start.lng],
    [end.lat, end.lng]
  ];
}