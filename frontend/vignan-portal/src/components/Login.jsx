import { useState } from "react";
import { users } from "../utils/users";

export default function Login({ onLogin }) {
  const [loginType, setLoginType] = useState("student");
  const [reg, setReg] = useState("");
  const [password, setPassword] = useState("");
  const [dept, setDept] = useState("CSE");

  const handleLogin = () => {
    if (!reg || !password) {
      alert("Please enter your Register Number and Password");
      return;
    }
    if (loginType === "admin") {
      if (reg === users.admin.reg && password === users.admin.password) {
        onLogin(users.admin);
      } else {
        alert("Invalid admin credentials");
      }
    } else {
      const user = users[reg];
      if (!user || user.password !== password || user.role !== "user") {
        alert("Invalid student credentials");
        return;
      }
      if (user.dept !== dept) {
        alert("Department mismatch");
        return;
      }
      onLogin(user);
    }
  };

  return (
    <div className="login-box">
      <h2>Login</h2>

      <label>
        <input
          type="radio"
          name="loginType"
          value="student"
          checked={loginType === "student"}
          onChange={() => setLoginType("student")}
        /> Student
      </label>
      {" "}
      <label>
        <input
          type="radio"
          name="loginType"
          value="admin"
          checked={loginType === "admin"}
          onChange={() => setLoginType("admin")}
        /> Admin
      </label>

      <input
        type="text"
        placeholder="Register Number"
        value={reg}
        onChange={(e) => setReg(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      {loginType === "student" && (
        <select value={dept} onChange={(e) => setDept(e.target.value)}>
          <option value="CSE">CSE</option>
          <option value="Civil">Civil</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Electrical">Electrical</option>
          <option value="Electronics">Electronics</option>
        </select>
      )}

      <button className="primary" onClick={handleLogin}>Login</button>
    </div>
  );
}
