import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useNavigate, useLocation } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, clearCart } = useCart() || {};
  const buyNowItem = location.state?.product || null;

  const [items, setItems] = useState([]);

  useEffect(() => {
    if (buyNowItem) {
      const p = buyNowItem;
      setItems([
        {
          _id: p._id,
          name: p.name,
          image: p.image,
          price: Number(p.price) || 0,
          quantity: p.quantity || 1,
          selectedSize:
            p.selectedSize ||
            (Array.isArray(p.sizes) ? p.sizes[0] : "Free Size"),
          selectedColor: p.selectedColor || "Default",
        },
      ]);
    } else {
      setItems(Array.isArray(cartItems) ? cartItems : []);
    }
  }, [buyNowItem, cartItems]);

  const [email, setEmail] = useState("");
  const [payMethod, setPayMethod] = useState("cod");
  const [addr, setAddr] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "Sri Lanka",
  });
  const [card, setCard] = useState({
    name: "",
    number: "",
    exp: "",
    cvc: "",
  });

  const { subtotal, shipping, total } = useMemo(() => {
    if (!Array.isArray(items) || items.length === 0)
      return { subtotal: 0, shipping: 0, total: 0 };

    const subtotal = items.reduce(
      (sum, it) => sum + (Number(it.price) || 0) * (it.quantity || 1),
      0
    );
    const shipping = items.length ? 450 : 0;
    return { subtotal, shipping, total: subtotal + shipping };
  }, [items]);

  // ✅ Final Place Order function
  const placeOrder = async () => {
    if (!items.length) return alert("Your cart is empty.");
    if (!email) return alert("Please enter your email.");

    if (payMethod === "cod") {
      if (!addr.fullName || !addr.address || !addr.city || !addr.postalCode)
        return alert("Please fill your shipping address.");
    } else {
      if (!card.name || !card.number || !card.exp || !card.cvc)
        return alert("Please fill your card details.");
    }

    const confirmOrder = window.confirm(
      `Are you sure you want to confirm your order?\n\nTotal: LKR ${total.toLocaleString()}`
    );
    if (!confirmOrder) return;

    try {
      const payload = {
        userEmail: email,
        paymentMethod:
          payMethod === "cod" ? "Cash on Delivery" : "Card Payment (Visa/Master)",
        shippingAddress:
          payMethod === "cod"
            ? {
                address1: addr.fullName,
                address2: addr.address,
                city: addr.city,
                postalCode: addr.postalCode,
                country: addr.country,
              }
            : null,
        items: items.map((it) => ({
          name: it.name,
          image: it.image,
          price: it.price,
          quantity: it.quantity,
          selectedSize: it.selectedSize || null,
          selectedColor: it.selectedColor || null,
        })),
        totalAmount: total,
      };

      // ✅ Correct API path (no /checkout)
      const res = await axios.post("http://localhost:5001/api/orders", payload, {
        headers: { "Content-Type": "application/json" },
      });

      if (res.status === 201) {
        clearCart();
        alert(`✅ Order placed successfully! A confirmation email has been sent to ${email}.`);
        navigate("/products");
      } else {
        alert("⚠️ Order failed. Please try again.");
      }
    } catch (err) {
      console.error("❌ Order Error:", err);
      alert("❌ Order failed. Please try again later.");
    }
  };

  // ✅ UI
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: 24, fontWeight: 800 }}>
        🧾 Checkout Details
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 380px",
          gap: 24,
        }}
      >
        {/* LEFT */}
        <div>
          <section style={{ marginBottom: 26 }}>
            <h3>Contact Information</h3>
            <input
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={input}
            />
          </section>

          <section style={{ marginBottom: 18 }}>
            <h3>Payment Method</h3>
            <label style={radioRow}>
              <input
                type="radio"
                checked={payMethod === "cod"}
                onChange={() => setPayMethod("cod")}
              />
              &nbsp; Cash on Delivery
            </label>
            <label style={radioRow}>
              <input
                type="radio"
                checked={payMethod === "card"}
                onChange={() => setPayMethod("card")}
              />
              &nbsp; Card Payment (Visa/Master)
            </label>
          </section>

          {payMethod === "cod" && (
            <section style={{ marginBottom: 26 }}>
              <h3>Shipping Address</h3>
              <input
                placeholder="Full Name"
                value={addr.fullName}
                onChange={(e) => setAddr({ ...addr, fullName: e.target.value })}
                style={input}
              />
              <input
                placeholder="Address"
                value={addr.address}
                onChange={(e) => setAddr({ ...addr, address: e.target.value })}
                style={input}
              />
              <input
                placeholder="City"
                value={addr.city}
                onChange={(e) => setAddr({ ...addr, city: e.target.value })}
                style={input}
              />
              <input
                placeholder="Postal Code"
                value={addr.postalCode}
                onChange={(e) =>
                  setAddr({ ...addr, postalCode: e.target.value })
                }
                style={input}
              />
              <input
                placeholder="Country"
                value={addr.country}
                onChange={(e) => setAddr({ ...addr, country: e.target.value })}
                style={input}
              />
            </section>
          )}

          {payMethod === "card" && (
            <section style={{ marginBottom: 26 }}>
              <h3>Card Details</h3>
              <input
                placeholder="Name on Card"
                value={card.name}
                onChange={(e) => setCard({ ...card, name: e.target.value })}
                style={input}
              />
              <input
                placeholder="Card Number (xxxx xxxx xxxx xxxx)"
                value={card.number}
                onChange={(e) => setCard({ ...card, number: e.target.value })}
                style={input}
              />
              <div style={{ display: "flex", gap: 12 }}>
                <input
                  placeholder="MM/YY"
                  value={card.exp}
                  onChange={(e) => setCard({ ...card, exp: e.target.value })}
                  style={{ ...input, flex: 1 }}
                />
                <input
                  placeholder="CVC"
                  value={card.cvc}
                  onChange={(e) => setCard({ ...card, cvc: e.target.value })}
                  style={{ ...input, flex: 1 }}
                />
              </div>
              <p style={{ color: "#666", marginTop: 8 }}>
                (Demo only — no real charge. Confirmation email will be sent.)
              </p>
            </section>
          )}

          <button onClick={placeOrder} style={primaryBtn}>
            PLACE ORDER
          </button>
        </div>

        {/* RIGHT - Order Summary */}
        <aside
          style={{
            border: "1px solid #e5e5e5",
            borderRadius: 12,
            padding: 16,
            height: "fit-content",
            background: "#fff",
          }}
        >
          <h3 style={{ marginTop: 4, marginBottom: 12 }}>Order Summary</h3>

          {items.length === 0 ? (
            <p style={{ color: "#777" }}>No products in cart 🛒</p>
          ) : (
            <div style={{ display: "grid", gap: 10, marginBottom: 12 }}>
              {items.map((it) => (
                <div
                  key={it._id + (it.selectedSize || "") + (it.selectedColor || "")}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "64px 1fr auto",
                    gap: 10,
                    alignItems: "center",
                  }}
                >
                  <img
                    src={
                      it.image?.startsWith("http")
                        ? it.image
                        : `${process.env.PUBLIC_URL || ""}${it.image || ""}`
                    }
                    alt={it.name}
                    style={{
                      width: 64,
                      height: 64,
                      objectFit: "cover",
                      borderRadius: 8,
                      background: "#f5f5f5",
                    }}
                  />
                  <div style={{ fontSize: 14 }}>
                    <div style={{ fontWeight: 700 }}>{it.name}</div>
                    <div style={{ color: "#666" }}>
                      {it.selectedSize ? `Size: ${it.selectedSize}` : ""}
                      {it.selectedColor ? ` · Color: ${it.selectedColor}` : ""}
                      {` · Qty: ${it.quantity}`}
                    </div>
                  </div>
                  <div style={{ fontWeight: 700 }}>
                    LKR {(it.price * it.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}

          <hr />
          <div style={row}>
            <span>Subtotal:</span>
            <strong>LKR {subtotal.toLocaleString()}</strong>
          </div>
          <div style={row}>
            <span>Shipping:</span>
            <strong>LKR {shipping.toLocaleString()}</strong>
          </div>
          <hr />
          <div style={{ ...row, fontSize: 18 }}>
            <span>Total:</span>
            <strong>LKR {total.toLocaleString()}</strong>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ✅ Styles
const input = {
  width: "100%",
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid #ddd",
  margin: "10px 0",
  outline: "none",
};

const primaryBtn = {
  background: "#ff69b4",
  color: "#fff",
  border: "none",
  padding: "12px 20px",
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 700,
};

const radioRow = { display: "block", margin: "6px 0" };
const row = {
  display: "flex",
  justifyContent: "space-between",
  padding: "8px 0",
};
