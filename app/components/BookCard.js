"use client";
import { useEffect, useState } from "react";
import { Skeleton } from "antd";
import axios from "../lib/axios";

export default function BookCard() {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await axios.get("/products?limit=100");
      const list = res.data.products;
      const random = list[Math.floor(Math.random() * list.length)];

      setBook(random);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <Skeleton active />;

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <img
        src={book.thumbnail}
        width={80}
        height={80}
        style={{ borderRadius: 6, objectFit: "cover" }}
      />
      <div>
        <b>{book.title}</b>
        <div style={{ color: "gray" }}>{book.brand}</div>
      </div>
    </div>
  );
}
