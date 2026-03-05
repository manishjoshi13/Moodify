import React from "react";
import { useNavigate } from "react-router-dom";

import '../styles/Navbar.css'
import useAuth from "../features/auth/hooks/useAuth";


const Navbar = () => {
  const navigate = useNavigate();
  const { user, handleLogout } = useAuth();

  const logoutUser = async () => {
    try {
      await handleLogout(); // your existing controller
      navigate("/login");
    } catch (err) {
      console.error("Logout failed");
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h2 className="logo" onClick={() => navigate("/")}>MoodiFy</h2>
      </div>

      <div className="nav-center">
        <button
          className="detect-btn"
          onClick={() => navigate("/detect")}
        >
          Detect Mood
        </button>
      </div>

      <div className="nav-right">
        <span className="welcome-text" style={{color:'white'}}>
          Hi, <strong>{user?.username}</strong>
        </span>

        <button className="logout-btn" onClick={logoutUser}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;