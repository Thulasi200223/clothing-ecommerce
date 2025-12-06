import { useNavigate } from "react-router-dom";
import "../styles/home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
      {/* 🏠 Hero Section */}
      <section className="home">
        <div className="hero">
          {/* Left Image */}
          <div
            className="side-image left"
            style={{
              backgroundImage: `url(${process.env.PUBLIC_URL}/images/side-left.jpg)`,
            }}
          >
            <div className="hero-content">
              <h1 className="hero-title">
                🛍️ Welcome to{" "}
                <span className="highlight">Clothing Store</span>
              </h1>

              <div className="taglines">
                <p className="tagline trendy">🐱 Trendy</p>
                <p className="tagline comfy">🎀 Comfortable</p>
                <p className="tagline affordable">💎 Affordable</p>
              </div>

              {/* 🛒 Shop Now Button */}
              <button
                onClick={() => navigate("/products")}
                style={{
                  backgroundColor: "#ff69b4",
                  color: "white",
                  padding: "10px 20px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  marginTop: "15px",
                }}
              >
                🛒 Shop Now
              </button>
            </div>
          </div>

          {/* Center Video */}
          <div className="video-container">
            <video
              className="bg-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            >
              <source src="/videos/fashion.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Right Image */}
          <div
            className="side-image right"
            style={{
              backgroundImage: `url(${process.env.PUBLIC_URL}/images/side-right.jpg)`,
            }}
          ></div>
        </div>
      </section>

      {/* 🧥 Category Section */}
      <section
        className="categories"
        style={{
          padding: "60px 0",
          textAlign: "center",
          backgroundColor: "#fff",
          width: "100%",
        }}
      >
        <h2
          style={{
            fontSize: "2.5rem",
            marginBottom: "50px",
            fontWeight: "bold",
            color: "#222",
          }}
        >
          Shop by Category
        </h2>

        <div
          className="category-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)", // ✅ 3 per row
            gap: "40px",
            justifyItems: "center",
            alignItems: "center",
            width: "90%",
            margin: "0 auto",
          }}
        >
          {[
            { name: "Women", img: "/images/women.jpg" },
            { name: "Men", img: "/images/men.jpg" },
            { name: "Unisex", img: "/images/unisex.jpg" },
            { name: "Denims", img: "/images/denims.jpg" },
            { name: "Cultural Dress", img: "/images/cultural.jpg" },
            { name: "Kids", img: "/images/kids.jpg" },
            { name: "New Arrival", img: "/images/new.jpg" },
            { name: "Formal", img: "/images/formal.jpg" },
            { name: "Pregnancy Wear", img: "/images/pregnancy-wear.jpg" },
          ].map((cat) => (
            <div
              key={cat.name}
              onClick={() => navigate(`/products?category=${encodeURIComponent(cat.name)}`)} // ✅ route to correct category
              style={{
                cursor: "pointer",
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                backgroundColor: "#fdfdfd",
                width: "100%",
                maxWidth: "350px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow =
                  "0 8px 25px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 4px 20px rgba(0,0,0,0.15)";
              }}
            >
              <img
                src={cat.img}
                alt={cat.name}
                style={{
                  width: "100%",
                  height: "320px",
                  objectFit: "cover",
                }}
              />
              <h3
                style={{
                  margin: "15px 0",
                  fontWeight: "700",
                  fontSize: "1.4rem",
                  color: "#333",
                }}
              >
                {cat.name}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
