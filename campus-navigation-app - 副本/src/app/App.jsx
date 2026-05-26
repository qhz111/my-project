import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import MapView from "../modules/navigation/components/MapView";
import MapEditor from "../modules/editor/components/MapEditor";

export default function App() {
  return (
    <BrowserRouter>

      {/* 顶部导航 */}
      <div style={{ padding: 10, background: "#222", color: "white" }}>
        <Link to="/" style={{ color: "white", marginRight: 20 }}>
          导航端
        </Link>

        <Link to="/editor" style={{ color: "white" }}>
          编辑后台
        </Link>
      </div>

      {/* 路由 */}
      <Routes>
        <Route path="/" element={<MapView />} />
        <Route path="/editor" element={<MapEditor />} />
      </Routes>

    </BrowserRouter>
  );
}