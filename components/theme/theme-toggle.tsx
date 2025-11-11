"use client";

import { useTheme } from "@/components/theme/theme-provider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex items-center gap-2 rounded-full border border-soft bg-card px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.3em] text-body transition hover:border-accent hover:text-accent"
      aria-label={label}
    >
      <span aria-hidden="true">{theme === "light" ? "☀️" : "🌙"}</span>
      <span>{theme === "light" ? "Light" : "Dark"}</span>
    </button>
  );
}
