import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import MapView from "../modules/navigation/components/MapView";
import MapEditor from "../modules/editor/components/MapEditor";

import Login from "../auth/Login";          // 🔥 新增
import Register from "../auth/Register";    // 🔥 新增
import RequireAuth from "../auth/RequireAuth"; // 🔥 新增

import { useAuthStore } from "../store/authStore"; // 🔥 新增

export default function App() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  return (
    <BrowserRouter>

      {/* 顶部导航（原样保留） */}
      <div style={{ padding: 10, background: "#222", color: "white", display: "flex", justifyContent: "space-between" }}>

        {/* 左侧：原有导航端、编辑后台 */}
        <div>
          <Link to="/" style={{ color: "white", marginRight: 20 }}>
            导航端
          </Link>

          <Link to="/editor" style={{ color: "white" }}>
            编辑后台
          </Link>
        </div>

        {/* 右侧：登录/退出按钮（新增） */}
        <div>
          {user ? (
            <>
              <span style={{ marginRight: 10 }}>当前用户：{user.username}</span>
              <button onClick={logout}>退出</button>
            </>
          ) : (
            <Link to="/login" style={{ color: "white" }}>
              登录
            </Link>
          )}
        </div>
      </div>

      {/* 路由（新增登录、注册，并给页面加登录保护） */}
      <Routes>
        {/* 登录 / 注册 */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 导航端（需要登录） */}
        <Route
          path="/"
          element={
            <RequireAuth>
              <MapView />
            </RequireAuth>
          }
        />

        {/* 编辑后台（需要登录） */}
        <Route
          path="/editor"
          element={
            <RequireAuth adminOnly={false}> 
              <MapEditor />
            </RequireAuth>
          }
        />
      </Routes>

    </BrowserRouter>
  );
}