"use client";

import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ onDark = false }: { onDark?: boolean }) {
  const [isDark, setIsDark] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const dark = saved ? saved === "dark" : true;
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
    setReady(true);
  }, []);

  useEffect(() => {
    // Don't write anything until the saved preference has been read,
    // otherwise the initial `true` would overwrite a saved "light".
    if (!ready) return;
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark, ready]);

  const toggleTheme = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    // Read the live theme from the page: there are two toggles (desktop + mobile menu)
    // and their local state can drift apart.
    const next = !document.documentElement.classList.contains("dark");
    const apply = () => {
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      setIsDark(next);
    };

    if (!document.startViewTransition) {
      apply();
      setIsAnimating(false);
      return;
    }

    document.documentElement.animate(
      { clipPath: ["inset(0 0 100% 0)", "inset(0)"] },
      {
        pseudoElement: "::view-transition-new(root)",
        duration: 600,
        easing: "ease-in-out",
      }
    );

    apply();

    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <button
      onClick={toggleTheme}
      className={`flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:border-accent/60 ${
        onDark
          ? "border-white/15 bg-white/[0.04] text-bone/70 hover:text-bone"
          : "border-light-border dark:border-white/15 bg-white/60 dark:bg-white/[0.04] text-gray-600 dark:text-bone/70 hover:text-gray-900 dark:hover:text-bone"
      }`}
      aria-label="Toggle theme"
    >
      {isDark ? <Moon size={16} /> : <Sun size={16} />}
    </button>
  );
}