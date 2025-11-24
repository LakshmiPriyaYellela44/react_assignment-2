import React from "react";
import "./Navbar.css";

export default function Navbar({ currentUser, onNavigate }) {
  return (
    <nav className="navbar">
      <div className="navbar-left" onClick={() => onNavigate("home")}>
        Gayathri Luxury Ladies PG
      </div>
      <div className="navbar-right">
        <button onClick={() => onNavigate("home")}>Home</button>
        <button onClick={() => onNavigate("food")}>Food Status</button>
        <button onClick={() => onNavigate("admin")}>Admin</button>
        {!currentUser && (
          <>
            <button onClick={() => onNavigate("login")}>Login</button>
            <button onClick={() => onNavigate("signup")}>Signup</button>
          </>
        )}
        {currentUser && (
          <span className="navbar-user">
            Logged in as <strong>{currentUser.email}</strong>
          </span>
        )}
      </div>
    </nav>
  );
}
