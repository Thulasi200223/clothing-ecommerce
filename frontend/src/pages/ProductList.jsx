// ✅ src/pages/Products.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [size, setSize] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();
  const { addToCart } = useCart();

  // ✅ Fetch products (search + filters + pagination)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/products", {
          params: {
            search,
            category,
            size,
            minPrice,
            maxPrice,
            page,
            limit: 12,
          },
        });

        console.log("📦 Backend Response:", res.data);

        // ✅ Safe: handle both array & object format
        if (res.data && Array.isArray(res.data.products)) {
          setProducts(res.data.products);
          setTotalPages(res.data.totalPages || 1);
        } else if (Array.isArray(res.data)) {
          setProducts(res.data);
          setTotalPages(1);
        } else {
          console.warn("⚠️ Unexpected API response:", res.data);
          setProducts([]);
        }
      } catch (err) {
        console.error("❌ Error fetching products:", err);
        setProducts([]);
      }
    };

    fetchProducts();
  }, [search, category, size, minPrice, maxPrice, page]);

  // ✅ Add to Cart
  const handleAddToCart = (product) => {
    addToCart({ ...product, quantity: 1 });
    alert(`${product.name} added to cart!`);
  };

  // ✅ Buy Now
  const handleBuyNow = (product) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in first to continue checkout.");
      navigate("/login");
      return;
    }
    navigate("/checkout", { state: { product: { ...product, quantity: 1 } } });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        👕 Clothing Collection
      </h1>

      {/* 🔍 Search & Filters */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "25px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={filterInput}
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={filterSelect}
        >
          <option value="">All Categories</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          style={filterSelect}
        >
          <option value="">All Sizes</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select>
        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          style={filterInput}
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={filterInput}
        />
      </div>

      {/* 🧾 Product Grid */}
      {Array.isArray(products) && products.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "30px",
          }}
        >
          {products.map((p) => (
            <div key={p._id} style={cardStyle}>
              <img src={p.image} alt={p.name} style={imgStyle} />
              <h3>{p.name}</h3>
              <p>Price: LKR {p.price}</p>
              <p>Sizes: {Array.isArray(p.sizes) ? p.sizes.join(", ") : "N/A"}</p>

              <div style={btnRow}>
                <button style={btnPrimary} onClick={() => handleAddToCart(p)}>
                  🛒 Add to Cart
                </button>
                <button style={btnSecondary} onClick={() => handleBuyNow(p)}>
                  ⚡ Buy Now
                </button>
                <button
                  style={btnShopNow}
                  onClick={() => navigate(`/product/${p._id}`)}
                >
                  🛍️ Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ textAlign: "center" }}>No products found.</p>
      )}

      {/* 📄 Pagination */}
      {totalPages > 1 && (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            style={paginationBtn}
          >
            ◀ Prev
          </button>
          <span style={{ margin: "0 15px" }}>
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            style={paginationBtn}
          >
            Next ▶
          </button>
        </div>
      )}
    </div>
  );
}

// ✅ Styles
const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "10px",
  textAlign: "center",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const imgStyle = {
  width: "100%",
  height: "250px",
  objectFit: "cover",
  borderRadius: "10px",
};

const btnRow = {
  display: "flex",
  justifyContent: "center",
  gap: "10px",
  marginTop: "10px",
  flexWrap: "wrap",
};

const btnPrimary = {
  padding: "8px 15px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
};

const btnSecondary = {
  padding: "8px 15px",
  backgroundColor: "#28a745",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
};

const btnShopNow = {
  padding: "8px 15px",
  backgroundColor: "#ffc107",
  color: "black",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
};

const paginationBtn = {
  padding: "6px 12px",
  border: "1px solid #007bff",
  backgroundColor: "#007bff",
  color: "white",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
};

const filterInput = {
  padding: "8px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  minWidth: "120px",
};

const filterSelect = {
  padding: "8px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};
