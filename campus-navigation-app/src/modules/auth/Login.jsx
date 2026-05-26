import { useState } from "react";
import { login } from "./auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const nav = useNavigate();

  const handleLogin = () => {
    const user = login(username, password);

    if (!user) {
      setMsg("账号或密码错误");
      return;
    }

    nav("/map");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>登录</h2>

      <input placeholder="用户名" value={username}
        onChange={(e) => setUsername(e.target.value)} />

      <br />

      <input type="password" placeholder="密码"
        value={password}
        onChange={(e) => setPassword(e.target.value)} />

      <br />

      <button onClick={handleLogin}>登录</button>

      <p style={{ color: "red" }}>{msg}</p>
    </div>
  );
}