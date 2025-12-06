// src/pages/Products.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const location = useLocation();
  const { addToCart } = useCart();

  // ✅ Get category from URL
  const searchParams = new URLSearchParams(location.search);
  const category = searchParams.get("category");
  const isAllProductsPage = !category; // true if not category

  // ✅ Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5001/api/products", {
          params: { category, limit: 36 },
        });

        if (Array.isArray(res.data)) setProducts(res.data);
        else if (Array.isArray(res.data.products))
          setProducts(res.data.products);
        else setProducts([]);
      } catch (err) {
        console.error("❌ Error fetching products:", err);
        setProducts([]);
      }
    };

    fetchProducts();
  }, [category]);

  // ✅ Apply search and price filters (only in All Products)
  const filteredProducts = products.filter((p) => {
    const matchSearch = p.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchMin =
      minPrice === "" || Number(p.price) >= Number(minPrice);
    const matchMax =
      maxPrice === "" || Number(p.price) <= Number(maxPrice);

    return matchSearch && matchMin && matchMax;
  });

  // ✅ Add to Cart
  const handleAddToCart = (product) => {
    addToCart({ ...product, quantity: 1 });
    alert(`🛒 ${product.name} added to cart!`);
  };

  return (
    <div style={{ padding: "40px" }}>
      {/* 🔹 Page Title */}
      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        {category
          ? `${category} Collection`
          : "All Products"}
      </h1>

      {/* 🔍 Filters only on All Products */}
      {isAllProductsPage && (
        <div style={filterContainer}>
          {/* Search Box */}
          <input
            type="text"
            placeholder="Search products..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            style={searchBox}
          />
          <button
            onClick={() => setSearchQuery(searchInput)}
            style={searchButton}
          >
            🔍 Search
          </button>

          {/* Price Filters */}
          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            style={priceBox}
          />
          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            style={priceBox}
          />
          <button
            onClick={() => {
              setMinPrice("");
              setMaxPrice("");
              setSearchQuery("");
              setSearchInput("");
            }}
            style={clearButton}
          >
            ❌ Clear
          </button>
        </div>
      )}

      {/* 🛍️ Product Grid */}
      {filteredProducts.length === 0 ? (
        <p style={{ textAlign: "center" }}>No products found.</p>
      ) : (
        <div style={gridStyle}>
          {filteredProducts.map((p) => (
            <div key={p._id} style={cardStyle}>
              <img src={p.image} alt={p.name} style={imgStyle} />
              <h3 style={{ margin: "10px 0" }}>{p.name}</h3>
              <p>Price: LKR {p.price}</p>
              <p>
                Sizes:{" "}
                {Array.isArray(p.sizes)
                  ? p.sizes.join(", ")
                  : "N/A"}
              </p>

              <div style={btnRow}>
                <button
                  style={btnPrimary}
                  onClick={() => handleAddToCart(p)}
                >
                  🛒 Add to Cart
                </button>

                <Link to={`/product/${p._id}`} style={linkStyle}>
                  👁️ View
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ✅ Styles
const filterContainer = {
  textAlign: "center",
  marginBottom: "35px",
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "10px",
};

const searchBox = {
  padding: "10px",
  width: "220px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const searchButton = {
  padding: "10px 15px",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

const priceBox = {
  padding: "10px",
  width: "120px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const clearButton = {
  padding: "10px 15px",
  backgroundColor: "#6c757d",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
};

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "35px",
  justifyContent: "center",
};

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "15px",
  textAlign: "center",
  boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  background: "white",
};

const imgStyle = {
  width: "100%",
  height: "320px",
  objectFit: "cover",
  borderRadius: "10px",
  marginBottom: "10px",
};

const btnRow = {
  display: "flex",
  justifyContent: "center",
  gap: "10px",
  marginTop: "10px",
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

const linkStyle = {
  padding: "8px 15px",
  backgroundColor: "#6c757d",
  color: "white",
  textDecoration: "none",
  borderRadius: "5px",
  fontWeight: "bold",
};
