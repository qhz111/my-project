import MapView from "../modules/navigation/components/MapView";
import MapEditor from "../modules/editor/components/MapEditor";

import Login from "../auth/Login";          // 🔥 新增
import Register from "../auth/Register";    // 🔥 新增

export const routes = [
  // ---------------- 原有内容（完全保留） ----------------
  {
    path: "/",
    element: <MapView />
  },
  {
    path: "/editor",
    element: <MapEditor />
  },

  // ---------------- 新增内容 ----------------
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  }
];