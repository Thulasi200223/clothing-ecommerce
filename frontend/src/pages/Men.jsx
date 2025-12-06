// src/pages/Men.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Men() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMenProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/products", {
          params: { category: "Men" },
        });
        setProducts(res.data);
      } catch (err) {
        console.error("❌ Error fetching men products:", err);
      }
    };
    fetchMenProducts();
  }, []);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          borderRadius: "8px",
          backgroundColor: "#333",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        ← Back to Home
      </button>

      {/* 🧢 Page Title */}
      <h1
        style={{
          fontSize: "2.5rem",
          marginBottom: "30px",
          fontWeight: "bold",
        }}
      >
        Men Collection
      </h1>

      {/* 🛍️ Product Grid */}
      {products.length === 0 ? (
        <p>No Men products found.</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "25px",
            justifyContent: "center",
          }}
        >
          {products.map((p) => (
            <div
              key={p._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "10px",
                textAlign: "center",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={p.image}
                alt={p.name}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
              <h3>{p.name}</h3>
              <p>LKR {p.price}</p>
              <button
                onClick={() => addToCart({ ...p, quantity: 1 })}
                style={{
                  backgroundColor: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "8px 15px",
                  cursor: "pointer",
                }}
              >
                🛒 Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
