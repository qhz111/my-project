import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../modules/auth/auth";

export default function Navbar() {
  const user = getCurrentUser();
  const nav = useNavigate();

  const handleLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <div style={{ padding: 10, background: "#222", color: "#fff" }}>
      <Link to="/map" style={{ marginRight: 10, color: "#fff" }}>
        地图
      </Link>

      {user?.role === "admin" && (
        <Link to="/editor" style={{ marginRight: 10, color: "yellow" }}>
          编辑器
        </Link>
      )}

      {!user ? (
        <>
          <Link to="/login" style={{ marginRight: 10 }}>
            登录
          </Link>
          <Link to="/register">注册</Link>
        </>
      ) : (
        <button onClick={handleLogout} style={{ marginLeft: 10 }}>
          退出 ({user.username})
        </button>
      )}
    </div>
  );
}