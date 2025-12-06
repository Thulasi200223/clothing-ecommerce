// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // ✅ Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("👋 Logged out successfully!");
    navigate("/login");
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000, // ensures clickable
        backgroundColor: "#007bff",
        padding: "8px 20px", // ✅ smaller height
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      {/* Left side links */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <Link to="/" style={linkStyle}>🏠 Home</Link>
        <Link to="/products" style={linkStyle}>👕 Products</Link>
        <Link to="/cart" style={linkStyle}>🛒 Cart</Link>
      </div>

      {/* Right side (Login/Register or User/Logout) */}
      <div style={{ display: "flex", alignItems: "center" }}>
        {!token ? (
          <>
            <Link to="/register" style={linkStyle}>📝 Register</Link>
            <Link to="/login" style={linkStyle}>🔑 Login</Link>
          </>
        ) : (
          <>
            <span style={{ color: "white", marginRight: "10px", fontWeight: "bold" }}>
              👋 {user?.name?.split(" ")[0] || "User"}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              style={logoutBtn}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

// ✅ Styles
const linkStyle = {
  color: "white",
  textDecoration: "none",
  marginRight: "15px",
  fontWeight: "bold",
  cursor: "pointer",
};

const logoutBtn = {
  backgroundColor: "white",
  color: "#007bff",
  border: "none",
  borderRadius: "6px",
  padding: "5px 10px",
  cursor: "pointer",
  fontWeight: "bold",
};
