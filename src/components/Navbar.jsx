import React from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";


export default function Navbar() {
  const navigate = useNavigate();
  
  return (
    <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">✦</div>
          <span>SkillSwap AI</span>
        </div>

        <div className="nav-links">
          <a href="#">Platform</a>
          <a href="#">Method</a>
          <a href="#">Community</a>
        </div>

        <div className="nav-actions">
          <button className="btn ghost" onClick={() => navigate("/login")}>Log in</button>
          <button className="btn primary" onClick={() => navigate("/register")}>Register</button>
        </div>
      </nav>
  );
}