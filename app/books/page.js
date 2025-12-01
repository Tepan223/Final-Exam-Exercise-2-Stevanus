"use client";
import React, { useEffect, useState, useContext } from "react";
import axios from "../lib/axios";
import {
  Table,
  Input,
  Select,
  Button,
  Space,
  Skeleton,
  message,
  Card,
} from "antd";
import Link from "next/link";
import Papa from "papaparse";
import { AppContext } from "../providers/AppContextProvider";

export default function BooksPage() {
  const { selectedCategory, setSelectedCategory } = useContext(AppContext);
  const [data, setData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const [booksRes, catRes] = await Promise.all([
          axios.get("/products?limit=100"),
          axios.get("/products/categories"),
        ]);
        setData(booksRes.data.products);
        setCategories(["all", ...catRes.data]);
      } catch (err) {
        message.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const filtered = data
    .filter((b) =>
      selectedCategory === "all" ? true : b.category === selectedCategory
    )
    .filter((b) => b.title.toLowerCase().includes(search.toLowerCase()));

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      render: (text, rec) => (
        <Link
          href={`/books/${rec.id}`}
          style={{
            color: "#444",
            textDecoration: "none", 
          }}
        >
          {text}
        </Link>
      ),
    },
    {
      title: "Price",
      dataIndex: "price",
      render: (p) => <span style={{ color: "#555" }}>${p}</span>,
    },
    { title: "Brand", dataIndex: "brand", render: (v) => <span>{v}</span> },
    {
      title: "Category",
      dataIndex: "category",
      render: (v) => <span style={{ color: "#666" }}>{v}</span>,
    },
    {
      title: "Action",
      render: (_, rec) => (
        <Link href={`/books/${rec.id}`}>
          <Button
            size="small"
            style={{
              borderRadius: 6,
              border: "1px solid #ccc",
              background: "#fafafa",
              color: "#333",
              fontWeight: 500,
            }}
          >
            View
          </Button>
        </Link>
      ),
    },
  ];

  function exportCSV() {
    const csv = Papa.unparse(
      filtered.map(({ id, title, price, brand, category }) => ({
        id,
        title,
        price,
        brand,
        category,
      }))
    );
    const blob = new Blob([csv]);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "books.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card
      variant={false}
      style={{
        padding: 20,
        borderRadius: 12,
        boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
        background: "#fff",
      }}
    >
      <Space style={{ marginBottom: 16 }} wrap>
        <Input.Search
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: 250,
            borderRadius: 6,
          }}
        />

        <Select
          value={selectedCategory}
          onChange={setSelectedCategory}
          style={{ width: 200 }}
        >
          {categories.map((c) => (
            <Select.Option key={c}>{c}</Select.Option>
          ))}
        </Select>

        <Button
          onClick={exportCSV}
          style={{
            borderRadius: 6,
            border: "1px solid #ccc",
            background: "#fafafa",
            color: "#333",
            fontWeight: 500,
          }}
        >
          Export CSV
        </Button>
      </Space>

      {loading ? (
        <Skeleton active paragraph={{ rows: 8 }} />
      ) : (
        <Table
          rowKey="id"
          columns={columns}
          dataSource={filtered}
          pagination={{ pageSize: 10 }}
          style={{
            borderRadius: 8,
          }}
        />
      )}
    </Card>
  );
}
