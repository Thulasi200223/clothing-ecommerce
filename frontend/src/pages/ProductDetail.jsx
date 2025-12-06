import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("");

  // ✅ Fetch single product from backend
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5001/api/products/${id}`);
        if (res.data) setProduct(res.data);
      } catch (err) {
        console.error("❌ Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        Loading product details...
      </div>
    );
  }

  // ✅ Add to cart
  const handleAddToCart = () => {
    if (!selectedSize && product.sizes?.length > 0) {
      return alert("Please select a size before adding to cart!");
    }

    addToCart({
      ...product,
      selectedSize,
      selectedColor,
      quantity,
    });

    alert(`🛒 ${product.name} (${selectedSize || "Free Size"}) added to cart!`);
  };

  // ✅ Buy Now
  const handleBuyNow = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in before proceeding to checkout!");
      navigate("/login");
      return;
    }

    if (!selectedSize && product.sizes?.length > 0) {
      alert("Please select a size before proceeding!");
      return;
    }

    navigate("/checkout", {
      state: {
        product: {
          ...product,
          selectedSize,
          quantity,
          selectedColor,
        },
      },
    });
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "60px",
        padding: "60px 20px",
        alignItems: "center",
      }}
    >
      {/* 🖼️ Product Image */}
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "420px",
          height: "520px",
          objectFit: "cover",
          borderRadius: "15px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
        }}
      />

      {/* 🛍️ Product Info */}
      <div style={{ maxWidth: "500px" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "700", color: "#222" }}>
          {product.name}
        </h1>
        <h3 style={{ color: "#ff69b4", marginBottom: "20px" }}>
          LKR {product.price ? product.price.toFixed(2) : "N/A"}
        </h3>

        <p style={{ color: "#555", lineHeight: "1.6" }}>
          {product.description || "Beautiful and comfortable clothing."}
        </p>

        {/* 🎨 Color Selector */}
        <div style={{ marginTop: "25px" }}>
          <h4>Color:</h4>
          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            {["#000", "#f28b82", "#a7ff83", "#80d8ff"].map((color) => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  border:
                    selectedColor === color
                      ? "3px solid #ff69b4"
                      : "1px solid #ccc",
                  backgroundColor: color,
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>

        {/* 📏 Size Selector */}
        {product.sizes && product.sizes.length > 0 && (
          <div style={{ marginTop: "25px" }}>
            <h4>Size:</h4>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "5px",
                    border:
                      selectedSize === size
                        ? "2px solid #ff69b4"
                        : "1px solid #ccc",
                    background:
                      selectedSize === size ? "#ffe6f0" : "transparent",
                    cursor: "pointer",
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 🔢 Quantity Selector */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "15px",
            marginTop: "25px",
          }}
        >
          <h4>Quantity:</h4>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              style={qtyBtn}
            >
              -
            </button>
            <span style={{ fontSize: "18px" }}>{quantity}</span>
            <button onClick={() => setQuantity((q) => q + 1)} style={qtyBtn}>
              +
            </button>
          </div>
        </div>

        {/* 🛒 Action Buttons */}
        <div style={{ marginTop: "35px", display: "flex", gap: "15px" }}>
          <button onClick={handleAddToCart} style={cartBtn}>
            🛒 Add to Cart
          </button>
          <button onClick={handleBuyNow} style={buyNowBtn}>
            ⚡ Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

// ✅ Styles
const qtyBtn = {
  background: "#eee",
  border: "1px solid #ccc",
  borderRadius: "5px",
  padding: "6px 12px",
  fontSize: "18px",
  cursor: "pointer",
};

const cartBtn = {
  backgroundColor: "#222",
  color: "#fff",
  border: "none",
  padding: "10px 22px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
};

const buyNowBtn = {
  backgroundColor: "#ff69b4",
  color: "#fff",
  border: "none",
  padding: "10px 22px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "600",
};
