import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = cartItems.length > 0 ? 450 : 0;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        <h2>Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <div style={{ padding: "50px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>🛍️ Shopping Cart</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "40px",
          alignItems: "start",
        }}
      >
        {/* 🧾 Cart Table */}
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            border: "1px solid #ddd",
          }}
        >
          <thead style={{ background: "#f5f5f5" }}>
            <tr>
              <th style={thStyle}>Product</th>
              <th style={thStyle}>Price</th>
              <th style={thStyle}>Quantity</th>
              <th style={thStyle}>Subtotal</th>
              <th style={thStyle}></th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item._id}>
                <td style={tdStyle}>
                  <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: "80px", height: "80px", borderRadius: "8px" }}
                    />
                    <div>
                      <strong>{item.name}</strong>
                      <p style={{ margin: 0, color: "#555" }}>
                        Size: {item.selectedSize}
                      </p>
                    </div>
                  </div>
                </td>
                <td style={tdStyle}>LKR {item.price.toFixed(2)}</td>
                <td style={tdStyle}>
                  {item.quantity}
                </td>
                <td style={tdStyle}>
                  LKR {(item.price * item.quantity).toFixed(2)}
                </td>
                <td style={tdStyle}>
                  <button
                    onClick={() => removeFromCart(item._id)}
                    style={removeBtn}
                  >
                    ✖
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 📦 Cart Summary */}
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "25px",
            background: "#fafafa",
          }}
        >
          <h2>Cart Totals</h2>
          <p style={summaryRow}>
            <strong>Subtotal:</strong>
            <span>LKR {subtotal.toFixed(2)}</span>
          </p>
          <p style={summaryRow}>
            <strong>Shipping:</strong>
            <span>LKR {shipping.toFixed(2)}</span>
          </p>
          <hr />
          <p style={{ ...summaryRow, fontWeight: "700", fontSize: "1.2rem" }}>
            <strong>Total:</strong>
            <span>LKR {total.toFixed(2)}</span>
          </p>

          <button
            onClick={() =>
              navigate("/checkout", {
                state: { cartItems, subtotal, shipping, total },
              })
            }
            style={checkoutBtn}
          >
            PROCEED TO CHECKOUT
          </button>

          <button
            onClick={clearCart}
            style={{
              background: "#ccc",
              color: "#000",
              border: "none",
              padding: "10px 20px",
              borderRadius: "5px",
              marginTop: "10px",
              cursor: "pointer",
            }}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

const thStyle = {
  textAlign: "left",
  padding: "15px",
  borderBottom: "1px solid #ddd",
};

const tdStyle = {
  padding: "15px",
  borderBottom: "1px solid #ddd",
};

const summaryRow = {
  display: "flex",
  justifyContent: "space-between",
  margin: "10px 0",
};

const checkoutBtn = {
  width: "100%",
  background: "#222",
  color: "white",
  padding: "12px 0",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  marginTop: "20px",
};

const removeBtn = {
  background: "none",
  color: "red",
  border: "none",
  cursor: "pointer",
  fontSize: "18px",
};
