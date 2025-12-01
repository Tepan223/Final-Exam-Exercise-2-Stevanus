"use client";
import React, { useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Layout, Menu } from "antd";
import ThemeToggle from "./ThemeToggle";
import { AppContext } from "../providers/AppContextProvider";

const { Sider } = Layout;

export default function Sidebar() {
  const { theme } = useContext(AppContext);
  const pathname = usePathname();

  const selectedKey = pathname.includes("/books") ? "books" : "dashboard";

  const colors = {
    lightBg: "#ffffff",       
    darkBg: "#141414",
    lightText: "#000000",       
    darkText: "#ffffff",
    lightBorder: "#f0f0f0",  
    darkBorder: "#303030",
  };

  return (
    <Sider
      width={240}
      theme={theme === "dark" ? "dark" : "light"}
      style={{
        background: theme === "dark" ? colors.darkBg : colors.lightBg,
        borderRight: `1px solid ${theme === "dark" ? colors.darkBorder : colors.lightBorder}`,
        height: "100vh",
        position: "sticky",
        top: 0,
        left: 0,
      }}
    >
      <div
        style={{
          height: 64,
          margin: "16px",
          background: theme === "dark" ? "rgba(255,255,255,0.05)" : "transparent",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          fontWeight: "bold",
          color: theme === "dark" ? "#fff" : colors.lightText,
          letterSpacing: "1px",
        }}
      >
        Books App
      </div>

      <Menu
        mode="inline"
        selectedKeys={[selectedKey]}
        style={{
          background: "transparent",
          borderRight: 0,
          padding: "0 10px",
        }}
        theme={theme === "dark" ? "dark" : "light"}
        items={[
          {
            key: "dashboard",
            label: <Link href="/dashboard">Dashboard</Link>,
            style: { margin: "8px 0", borderRadius: 8 },
          },
          {
            key: "books",
            label: <Link href="/books">Books List</Link>,
            style: { margin: "8px 0", borderRadius: 8 },
          },
        ]}
      />

      <div
        style={{
          position: "absolute",
          bottom: 20,
          width: "100%",
          padding: "0 24px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            padding: "12px",
            background: theme === "dark" ? "#1f1f1f" : "#ffffff",
            borderRadius: 12,
            boxShadow: theme === "dark" ? "none" : "0 2px 8px rgba(0,0,0,0.05)",
            width: "100%",
            textAlign: "center",
            border: `1px solid ${theme === "dark" ? colors.darkBorder : colors.lightBorder}`,
          }}
        >
          <ThemeToggle />
        </div>
      </div>
    </Sider>
  );
}