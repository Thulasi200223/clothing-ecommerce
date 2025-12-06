// src/App.js
import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// 🧩 Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Kids from "./pages/Kids";
import Unisex from "./pages/Unisex";
import Denims from "./pages/Denims";
import Cultural from "./pages/Cultural";
import Formal from "./pages/Formal";
import NewArrival from "./pages/NewArrival";
import PregnancyWear from "./pages/PregnancyWear";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import Navbar from "./components/Navbar";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // ✅ Detect login from localStorage — this runs only once
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
    setLoading(false);
  }, []);

  // ✅ Listen for login/logout across tabs
  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  if (loading) return <div>Loading...</div>; // Prevent flicker on refresh

  return (
    <>
      <Navbar />

      <Routes>
        {/* 🏠 Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />

        {/* 👕 Category Pages */}
        <Route path="/category/men" element={<Men />} />
        <Route path="/category/women" element={<Women />} />
        <Route path="/category/kids" element={<Kids />} />
        <Route path="/category/unisex" element={<Unisex />} />
        <Route path="/category/denims" element={<Denims />} />
        <Route path="/category/cultural" element={<Cultural />} />
        <Route path="/category/formal" element={<Formal />} />
        <Route path="/category/newarrival" element={<NewArrival />} />
        <Route path="/category/pregnancywear" element={<PregnancyWear />} />

        {/* 💳 Checkout — only requires login once */}
        <Route
          path="/checkout"
          element={
            isLoggedIn ? <Checkout /> : <Navigate to="/login" replace />
          }
        />

        {/* 👤 Auth Pages */}
        <Route
          path="/register"
          element={
            isLoggedIn ? <Navigate to="/" replace /> : <Register />
          }
        />
        <Route
          path="/login"
          element={
            isLoggedIn ? <Navigate to="/" replace /> : <Login setIsLoggedIn={setIsLoggedIn} />
          }
        />

        {/* 🚫 Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
