import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleRegister = () => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (users.find((u) => u.username === username)) {
      alert("用户已存在");
      return;
    }

    users.push({ username, password, role: "user" });

    localStorage.setItem("users", JSON.stringify(users));

    alert("注册成功");
    nav("/login");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>注册</h2>

      <input placeholder="用户名"
        value={username}
        onChange={(e) => setUsername(e.target.value)} />

      <br />

      <input type="password" placeholder="密码"
        value={password}
        onChange={(e) => setPassword(e.target.value)} />

      <br />

      <button onClick={handleRegister}>注册</button>
    </div>
  );
}