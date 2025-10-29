// src/components/layout/Header.js
import React from "react";
import "./Header.css";

function Header({ onLogout }) {
  return (
    <header className="app-header">
      <h1 className="app-title">Project Dashboard</h1>
      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </header>
  );
}

export default Header;
