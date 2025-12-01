"use client";
import React from "react";

export default function CategoriesList({ categories }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {categories.map((c) => (
        <div
          key={c.slug}
          style={{
            padding: "8px 12px",
            borderRadius: 6,
            background: "#f5f5f5",
            border: "1px solid #e5e5e5",
          }}
        >
          {c.name}
        </div>
      ))}
    </div>
  );
}
