"use client";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

export type Mode = "light" | "dark";

export function readMode(): Mode {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

/** Light / dark switch for the whole site. Remembers the choice. */
export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>("light");
  useEffect(() => setMode(readMode()), []);

  const flip = () => {
    const next: Mode = mode === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.classList.add("theme-anim");
    root.dataset.theme = next;
    try {
      localStorage.setItem("site-theme", next);
    } catch {}
    window.dispatchEvent(new CustomEvent("site-theme", { detail: next }));
    setMode(next);
    window.setTimeout(() => root.classList.remove("theme-anim"), 450);
  };

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      onClick={flip}
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      title={mode === "dark" ? "Light mode" : "Dark mode"}
    >
      <span className="tt-icon tt-sun"><Icon name="sun" /></span>
      <span className="tt-icon tt-moon"><Icon name="moon" /></span>
    </button>
  );
}
