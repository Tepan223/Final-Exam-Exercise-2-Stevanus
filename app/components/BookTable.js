"use client";

import React, { useState, useEffect } from "react";
import { Table, Skeleton } from "antd";
import Link from "next/link";

export default function BookTable({ data, loading }) {
  const [tableLoading, setTableLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      const t = setTimeout(() => setTableLoading(false), 300);
      return () => clearTimeout(t);
    }
  }, [loading]);

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      render: (text, rec) => <Link href={`/books/${rec.id}`}>{text}</Link>,
    },
    {
      title: "Price",
      dataIndex: "price",
      render: (p) => `$${p}`,
    },
    {
      title: "Brand",
      dataIndex: "brand",
    },
    {
      title: "Category",
      dataIndex: "category",
    },
    {
      title: "Action",
      render: (_, rec) => (
        <Link href={`/books/${rec.id}`}>
          <button
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              background: "#1677ff",
              color: "white",
              border: "none",
            }}
          >
            View
          </button>
        </Link>
      ),
    },
  ];

  if (tableLoading) {
    return <Skeleton active paragraph={{ rows: 7 }} />;
  }

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={{ pageSize: 10 }}
    />
  );
}
