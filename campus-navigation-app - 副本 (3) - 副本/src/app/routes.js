import MapView from "../modules/navigation/components/MapView";
import MapEditor from "../modules/editor/components/MapEditor";

export const routes = [
  {
    path: "/",
    element: <MapView />
  },
  {
    path: "/editor",
    element: <MapEditor />
  }
];