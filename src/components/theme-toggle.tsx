"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle color theme"}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-transparent text-ink-secondary transition-colors hover:border-border-strong hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-[15px] w-[15px]" strokeWidth={1.6} />
        ) : (
          <Moon className="h-[15px] w-[15px]" strokeWidth={1.6} />
        )
      ) : (
        <span className="h-[15px] w-[15px]" aria-hidden="true" />
      )}
    </button>
  );
}
