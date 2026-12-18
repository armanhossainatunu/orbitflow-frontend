"use client";

import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Button, Tooltip } from "antd";
import { useThemeMode } from "@/components/providers/app-providers";

export function ThemeToggle() {
  const { colorMode, mounted, toggleColorMode } = useThemeMode();
  const isDark = mounted && colorMode === "dark";

  return (
    <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
      <Button
        type="text"
        size="middle"
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        icon={isDark ? <SunOutlined /> : <MoonOutlined />}
        onClick={toggleColorMode}
        style={{
          color: "var(--of-on-surface-secondary)",
        }}
      />
    </Tooltip>
  );
}
