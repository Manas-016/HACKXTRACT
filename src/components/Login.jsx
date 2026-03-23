import React from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { FiHome } from "react-icons/fi";



function Login() {
    const navigate = useNavigate();
    
  return (
    <>
    <div className="home-icon" onClick={() => navigate("/")}>
  <FiHome />
</div>
    
    <div className="auth-page">
        

      <div className="auth-card">

        <h2>Welcome Back</h2>
        <p>Login to continue your learning journey</p>

        <form className="auth-form">

          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />

          <button type="submit">Login</button>

        </form>

        <span className="switch" onClick={() => navigate("/register")}>
          Don’t have an account? Register
        </span>

      </div>

    </div>
    </>
  );
}

export default Login;