import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={{ background: "#333", padding: "10px" }}>
      <ul style={{ display: "flex", gap: "15px", listStyle: "none" }}>
        <li><Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link></li>
        <li><Link to="/products" style={{ color: "white", textDecoration: "none" }}>Products</Link></li>
        <li><Link to="/cart" style={{ color: "white", textDecoration: "none" }}>Cart</Link></li>
        <li><Link to="/checkout" style={{ color: "white", textDecoration: "none" }}>Checkout</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
