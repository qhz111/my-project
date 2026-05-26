import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Login() {
  const login = useAuthStore((s) => s.login);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleLogin = () => {
    const res = login({ username, password });
    if (!res.success) {
      alert("账号或密码错误");
      return;
    }
    nav("/");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>登录</h2>

      <input
        placeholder="用户名"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      /><br/>

      <input
        placeholder="密码"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      /><br/>

      <button onClick={handleLogin}>登录</button>

      <p onClick={() => nav("/register")} style={{ color: "blue" }}>
        去注册 →
      </p>
    </div>
  );
}