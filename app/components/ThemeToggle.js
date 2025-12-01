"use client";
import { Switch } from "antd";
import { AppContext } from "../providers/AppContextProvider";
import { useContext } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useContext(AppContext);

  return (
    <div>
      <span style={{ marginRight: 8 }}>Dark</span>
      <Switch
        checked={theme === "dark"}
        onChange={(v) => setTheme(v ? "dark" : "light")}
      />
    </div>
  );
}
