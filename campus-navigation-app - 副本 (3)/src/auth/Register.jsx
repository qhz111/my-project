import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Register() {
  const register = useAuthStore((s) => s.register);
  const nav = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    const res = register({ username, password, role: "user" });
    if (!res.success) {
      alert(res.msg);
      return;
    }
    alert("注册成功");
    nav("/login");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>注册</h2>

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

      <button onClick={handleRegister}>注册</button>
    </div>
  );
}