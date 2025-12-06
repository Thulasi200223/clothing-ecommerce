import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function PregnancyWear() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/products", {
          params: { category: "Pregnancy Wear" },
        });
        setProducts(res.data);
      } catch (err) {
        console.error("❌ Error fetching pregnancy wear products:", err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <button onClick={() => navigate("/")} style={btnBack}>
        ← Back
      </button>
      <h1 style={title}>Pregnancy Wear Collection</h1>
      <ProductGrid products={products} addToCart={addToCart} />
    </div>
  );
}

const btnBack = {
  marginBottom: "20px",
  padding: "10px 20px",
  borderRadius: "8px",
  backgroundColor: "#333",
  color: "white",
  border: "none",
  cursor: "pointer",
};
const title = {
  fontSize: "2.5rem",
  marginBottom: "30px",
  fontWeight: "bold",
};

function ProductGrid({ products, addToCart }) {
  if (products.length === 0)
    return <p>No Pregnancy Wear products found.</p>;
  return (
    <div style={grid}>
      {products.map((p) => (
        <div key={p._id} style={card}>
          <img src={p.image} alt={p.name} style={img} />
          <h3>{p.name}</h3>
          <p>LKR {p.price}</p>
          <button onClick={() => addToCart({ ...p, quantity: 1 })} style={btn}>
            🛒 Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "25px",
  justifyContent: "center",
};
const card = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "10px",
  textAlign: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};
const img = {
  width: "100%",
  height: "250px",
  objectFit: "cover",
  borderRadius: "10px",
};
const btn = {
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "5px",
  padding: "8px 15px",
  cursor: "pointer",
};
