import React, { useState } from "react";
import "./LoginForm.css";


export default function SignupForm({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="card auth-card">
      <h2>Signup</h2>
      <input
        className="text-input"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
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
        onClick={() => onSignup({ name, email, password })}
      >
        Create account
      </button>
      <p className="auth-switch">
        Already have an account?{" "}
        <button className="link-btn" onClick={onSwitchToLogin}>
          Login
        </button>
      </p>
    </div>
  );
}
