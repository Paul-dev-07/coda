import type { SandpackTheme } from "@codesandbox/sandpack-react";

export const codaTheme: SandpackTheme = {
  colors: {
    surface1: "#0b0b14",
    surface2: "#1a1a2a",
    surface3: "#24243a",
    clickable: "#9a9ab5",
    base: "#d6d6e7",
    disabled: "#4d4d66",
    hover: "#ffffff",
    accent: "#a78bfa",
    error: "#fb7185",
    errorSurface: "#2a1220",
  },
  syntax: {
    plain: "#e4e4f0",
    comment: { color: "#6b6b85", fontStyle: "italic" },
    keyword: "#c4b5fd",
    tag: "#67e8f9",
    punctuation: "#9a9ab5",
    definition: "#fcd34d",
    property: "#93c5fd",
    static: "#f9a8d4",
    string: "#86efac",
  },
  font: {
    body: "var(--font-geist-sans)",
    mono: "var(--font-geist-mono), ui-monospace, monospace",
    size: "14px",
    lineHeight: "1.7",
  },
};
