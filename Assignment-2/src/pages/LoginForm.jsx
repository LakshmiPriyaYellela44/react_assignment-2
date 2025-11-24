import React, { useState } from "react";
import "./LoginForm.css";


export default function LoginForm({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="card auth-card">
      <h2>Login</h2>
      <input
        className="text-input"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="text-input"
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        className="primary-btn"
        onClick={() => onLogin({ email, password })}
      >
        Login
      </button>
      <p className="auth-switch">
        Don’t have an account?{" "}
        <button className="link-btn" onClick={onSwitchToSignup}>
          Signup
        </button>
      </p>
    </div>
  );
}
