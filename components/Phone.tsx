import tops from "@/lib/shot-tops.json";

const topOf = (key: string) => (tops as Record<string, string>)[key] ?? "#000";

/** The fake Android status bar drawn above every screenshot. */
export function StatusBar() {
  return (
    <div className="statusbar" aria-hidden="true">
      <span className="sb-time">9:41</span>
      <span className="sb-cam" />
      <span className="sb-icons">
        <svg viewBox="0 0 16 12" width="15" height="11">
          <path d="M1 11h2V8H1zM5 11h2V6H5zM9 11h2V3.5H9zM13 11h2V1h-2z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 16 12" width="15" height="11">
          <path d="M8 11.5L.6 3.6a10.8 10.8 0 0 1 14.8 0z" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 24 12" width="22" height="11">
          <rect x=".5" y=".5" width="20" height="11" rx="3" fill="none" stroke="currentColor" opacity=".5" />
          <rect x="2" y="2" width="15" height="8" rx="1.6" fill="currentColor" />
          <rect x="21.5" y="4" width="1.8" height="4" rx=".8" fill="currentColor" opacity=".5" />
        </svg>
      </span>
    </div>
  );
}

/**
 * An Android phone frame around a real app screenshot.
 * It renders the light and dark screenshot; CSS shows the one that
 * matches the site theme (hidden images with loading="lazy" never download).
 */
export function Phone({
  shot,
  alt,
  className = "",
  eager = false,
}: {
  shot: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <figure className={`phone ${className}`}>
      <div className="phone-screen">
        {(["light", "dark"] as const).map((mode) => (
          <div
            key={mode}
            className={`phone-shot only-${mode}`}
            data-ink={mode}
            style={{ ["--top" as string]: topOf(`${shot}-${mode}`) }}
          >
            <StatusBar />
            <img
              src={`/shots/${shot}-${mode}.webp`}
              alt={alt}
              width={720}
              height={1465}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={eager ? "high" : "auto"}
            />
          </div>
        ))}
      </div>
    </figure>
  );
}
