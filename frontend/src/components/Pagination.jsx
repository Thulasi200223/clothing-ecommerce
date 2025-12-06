import React from "react";

export default function Pagination({ page, pages, onPage }) {
  if (pages <= 1) return null;

  return (
    <div style={{ display: "flex", justifyContent: "center", margin: "20px 0" }}>
      {Array.from({ length: pages }).map((_, i) => (
        <button
          key={i}
          onClick={() => onPage(i + 1)}
          style={{
            padding: "8px 12px",
            margin: "0 5px",
            background: i + 1 === page ? "#222" : "#eee",
            color: i + 1 === page ? "#fff" : "#000",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
