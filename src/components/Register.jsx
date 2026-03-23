import React from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import { FiHome } from "react-icons/fi";



function Register() {
    const navigate = useNavigate();

    return (
        <>
            <div className="home-icon" onClick={() => navigate("/")}>
                <FiHome />
            </div>

            <div className="auth-page">
                

                <div className="auth-card">

                    <h2>Create Account</h2>
                    <p>Join the SkillSwap network</p>

                    <form className="auth-form">

                        <input type="text" placeholder="Username" />
                        <input type="email" placeholder="Email" />
                        <input type="password" placeholder="Password" />

                        <input type="text" placeholder="Skills You Teach" />
                        <input type="text" placeholder="Skills You Want to Learn" />

                        <button type="submit">Register</button>

                    </form>

                    <span className="switch" onClick={() => navigate("/login")}>
                        Already have an account? Login
                    </span>

                </div>

            </div>
        </>
    );
}

export default Register;