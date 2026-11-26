"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
      title={isDark ? "Mode Terang" : "Mode Gelap"}
      className="btn-brutal inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--surface)] text-[var(--foreground)] border-2 border-[var(--border)] shadow-brutal-sm cursor-pointer"
    >
      {isDark ? <Sun className="w-4 h-4 text-[var(--secondary)]" /> : <Moon className="w-4 h-4" />}
    </button>
  );
}
