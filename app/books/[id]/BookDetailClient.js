"use client";

import React, { useState, useContext } from "react";
import {
  Skeleton,
  Button,
  Modal,
  Descriptions,
  Image,
  message,
  Card,
  Row,
  Col,
  Typography,
  Tag,
  Rate,
  Divider,
  Space,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  ArrowLeftOutlined,
  TagOutlined,
  ShopOutlined,
} from "@ant-design/icons";
import EditBookModal from "../../components/EditBookModal";
import { useRouter } from "next/navigation";
import { AppContext } from "../../providers/AppContextProvider";

const { Title, Text, Paragraph } = Typography;

export default function BookDetailClient({ book }) {
  const router = useRouter();
  const { theme } = useContext(AppContext);
  const isDark = theme === "dark";
  const [editOpen, setEditOpen] = useState(false);

  const palette = {
    bg: isDark ? "#0d0d0d" : "#ffffff",
    cardBg: isDark ? "#141414" : "#ffffff",
    textPrimary: isDark ? "#f5f5f5" : "#1f1f1f",
    textSecondary: isDark ? "#aaaaaa" : "#555555",
    border: isDark ? "#333" : "#e6e6e6",
    subCardBg: isDark ? "#1e1e1e" : "#fafafa",
    tagBg: isDark ? "#1e1e1e" : "#f5f5f5",
    icon: isDark ? "#cccccc" : "#333333",
    buttonBg: isDark ? "#1a1a1a" : "#fafafa",
    buttonText: isDark ? "#eeeeee" : "#333333",
  };

  if (!book) {
    return (
      <div style={{ padding: 40, maxWidth: 1000, margin: "0 auto" }}>
        <Skeleton
          active
          avatar
          paragraph={{ rows: 6 }}
          title={false}
          style={{ background: palette.bg }}
        />
      </div>
    );
  }

  function deleteBook() {
    Modal.confirm({
      title: "Delete Book?",
      content: "This action cannot be undone. This is only a local simulation.",
      okText: "Yes, Delete",
      okType: "danger",
      cancelText: "Cancel",
      onOk() {
        message.success("Book deleted (simulation)");
        router.push("/books");
      },
    });
  }

  const discountedPrice = (
    book.price -
    (book.price * book.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div
      style={{
        maxWidth: 1000,
        margin: "0 auto",
        paddingBottom: 40,
        color: palette.textPrimary,
      }}
    >
      <Button
        type="text"
        icon={<ArrowLeftOutlined style={{ color: palette.icon }} />}
        onClick={() => router.back()}
        style={{
          marginBottom: 16,
          fontSize: "16px",
          color: palette.textSecondary,
        }}
      >
        Back to List
      </Button>

      <Card
        style={{
          borderRadius: 12,
          background: palette.cardBg,
          border: `1px solid ${palette.border}`,
          boxShadow: isDark ? "none" : "0 4px 14px rgba(0,0,0,0.05)",
        }}
      >
        <Row gutter={[48, 32]} align="top">
          {/* LEFT IMAGE */}
          <Col xs={24} md={9} style={{ textAlign: "center" }}>
            <div
              style={{
                background: palette.subCardBg,
                padding: 20,
                borderRadius: 12,
                border: `1px solid ${palette.border}`,
                display: "inline-block",
              }}
            >
              <Image
                src={book.thumbnail}
                width={260}
                style={{
                  borderRadius: 8,
                  objectFit: "cover",
                }}
              />
            </div>
          </Col>

          <Col xs={24} md={15}>
            <div style={{ marginBottom: 12 }}>
              <Tag
                icon={<TagOutlined style={{ color: palette.icon }} />}
                style={{
                  background: palette.tagBg,
                  color: palette.textPrimary,
                  border: `1px solid ${palette.border}`,
                  paddingInline: 10,
                }}
              >
                {book.category}
              </Tag>

              <Tag
                icon={<ShopOutlined style={{ color: palette.icon }} />}
                style={{
                  background: palette.tagBg,
                  color: palette.textPrimary,
                  border: `1px solid ${palette.border}`,
                  paddingInline: 10,
                  marginLeft: 8,
                }}
              >
                {book.brand}
              </Tag>
            </div>

            <Title
              level={2}
              style={{
                margin: "0 0 16px 0",
                color: palette.textPrimary,
              }}
            >
              {book.title}
            </Title>

            <div
              style={{
                marginBottom: 20,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Rate disabled allowHalf defaultValue={book.rating} />

              <Text style={{ color: palette.textSecondary }}>
                ({book.rating} / 5.0)
              </Text>
            </div>

            <div style={{ marginBottom: 20 }}>
              <Text
                delete
                style={{
                  fontSize: 16,
                  marginRight: 8,
                  color: palette.textSecondary,
                }}
              >
                ${book.price}
              </Text>

              <Title
                level={4}
                style={{
                  color: palette.textPrimary,
                  margin: 0,
                  display: "inline-block",
                }}
              >
                ${discountedPrice}
              </Title>

              <Tag
                style={{
                  marginLeft: 10,
                  background: palette.tagBg,
                  color: palette.textPrimary,
                  border: `1px solid ${palette.border}`,
                  paddingInline: 10,
                }}
              >
                -{book.discountPercentage}% OFF
              </Tag>
            </div>

            <Divider style={{ borderColor: palette.border }} />

            <Descriptions
              column={1}
              size="middle"
              layout="vertical"
              labelStyle={{ color: palette.textPrimary }}
              contentStyle={{ color: palette.textSecondary }}
            >
              <Descriptions.Item
                label={
                  <Text strong style={{ color: palette.textPrimary }}>
                    Description
                  </Text>
                }
              >
                <Paragraph
                  style={{
                    fontSize: 15,
                    color: palette.textSecondary,
                    lineHeight: 1.6,
                  }}
                >
                  {book.description}
                </Paragraph>
              </Descriptions.Item>

              <Descriptions.Item
                label={
                  <Text strong style={{ color: palette.textPrimary }}>
                    Stock Availability
                  </Text>
                }
              >
                <Text strong style={{ color: palette.textPrimary }}>
                  {book.stock > 0
                    ? `${book.stock} items available`
                    : "Out of Stock"}
                </Text>
              </Descriptions.Item>
            </Descriptions>

            <Divider style={{ borderColor: palette.border }} />

            <Space size="middle" wrap>
              <Button
                size="large"
                icon={<EditOutlined style={{ color: palette.icon }} />}
                onClick={() => setEditOpen(true)}
                style={{
                  borderRadius: 6,
                  border: `1px solid ${palette.border}`,
                  background: palette.buttonBg,
                  color: palette.buttonText,
                  fontWeight: 500,
                }}
              >
                Edit Book
              </Button>

              <Button
                danger
                size="large"
                icon={<DeleteOutlined />}
                onClick={deleteBook}
                style={{ borderRadius: 6 }}
              >
                Delete
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <EditBookModal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        book={book}
        onSave={() => message.success("Edited (simulation)")}
      />
    </div>
  );
}
