"use client";
import { useEffect, useState } from "react";
import tops from "@/lib/shot-tops.json";
import { StatusBar } from "./Phone";
import { readMode, type Mode } from "./ThemeToggle";

const COLORS = [
  { id: "mint", name: "Mint", swatch: "#1fa77a" },
  { id: "ocean", name: "Ocean", swatch: "#1e9bd7" },
  { id: "forest", name: "Forest", swatch: "#4f7f5a" },
  { id: "lavender", name: "Lavender", swatch: "#8b6cf0" },
  { id: "blossom", name: "Blossom", swatch: "#e0569b" },
  { id: "coral", name: "Coral", swatch: "#e5484d" },
  { id: "sunset", name: "Sunset", swatch: "#e48a3c" },
  { id: "gold", name: "Gold", swatch: "#c99a12" },
  { id: "nord", name: "Nord", swatch: "#5e81ac" },
] as const;

type ColorId = (typeof COLORS)[number]["id"];

/** Interactive theme picker: tap a colour or a mode, the phone updates. */
export function ThemeStudio() {
  const [color, setColor] = useState<ColorId>("mint");
  const [mode, setMode] = useState<Mode>("light");

  // Start in the same mode as the site, and follow the site toggle.
  useEffect(() => {
    setMode(readMode());
    const on = (e: Event) => setMode((e as CustomEvent<Mode>).detail);
    window.addEventListener("site-theme", on);
    return () => window.removeEventListener("site-theme", on);
  }, []);

  // Warm the cache so switching feels instant.
  useEffect(() => {
    const t = window.setTimeout(() => {
      COLORS.forEach((c) =>
        (["light", "dark"] as const).forEach((m) => {
          const img = new Image();
          img.src = `/shots/themes/${c.id}-${m}.webp`;
        })
      );
    }, 2500);
    return () => window.clearTimeout(t);
  }, []);

  const key = `themes/${color}-${mode}`;
  const current = COLORS.find((c) => c.id === color)!;

  return (
    <div className="studio">
      <div className="studio-stage">
        <div className="studio-glow" style={{ ["--glow" as string]: current.swatch }} />
        <figure className="phone studio-phone">
          <div className="phone-screen">
            <div
              key={key}
              className="phone-shot swap-in"
              data-ink={mode}
              style={{ ["--top" as string]: (tops as Record<string, string>)[key] }}
            >
              <StatusBar />
              <img
                src={`/shots/${key}.webp`}
                alt={`TeachAssist Dashboard home screen in the ${current.name} theme, ${mode} mode`}
                width={720}
                height={1465}
                decoding="async"
              />
            </div>
          </div>
        </figure>
      </div>

      <div className="studio-controls">
        <div className="studio-row">
          <span className="studio-label">Mode</span>
          <span className="studio-rule" />
          <div className="seg" role="radiogroup" aria-label="Preview mode">
            {(["light", "dark"] as const).map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={mode === m}
                className={mode === m ? "on" : ""}
                onClick={() => setMode(m)}
              >
                {m === "light" ? "Light" : "Dark"}
              </button>
            ))}
          </div>
        </div>

        <div className="studio-row">
          <span className="studio-label">Colour</span>
          <span className="studio-rule" />
          <span className="studio-value" aria-live="polite">{current.name}</span>
        </div>

        <div className="swatches" role="radiogroup" aria-label="Preview colour">
          {COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              role="radio"
              aria-checked={color === c.id}
              aria-label={c.name}
              title={c.name}
              className={`swatch ${color === c.id ? "on" : ""}`}
              style={{ ["--sw" as string]: c.swatch }}
              onClick={() => setColor(c.id)}
            />
          ))}
        </div>
        <p className="studio-note">Showing 9 of the 15 colour themes. Every one works in light and dark.</p>
      </div>
    </div>
  );
}
