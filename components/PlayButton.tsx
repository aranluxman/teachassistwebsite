import { SITE } from "@/lib/site";

/** "Get it on Google Play" button that links to the Play Store listing. */
export function PlayButton({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <a
      className={`play-btn play-${size}`}
      href={SITE.playStore}
      target="_blank"
      rel="noopener"
      aria-label="Get TeachAssist Dashboard on Google Play"
    >
      <svg className="play-logo" viewBox="0 0 28 30" aria-hidden="true">
        <path d="M1.2 1.1 15.6 15 1.2 28.9c-.5-.3-.8-.9-.8-1.6V2.7c0-.7.3-1.3.8-1.6z" fill="#00d7fe" />
        <path d="M20.4 10.2 15.6 15 1.2 1.1C1.7.8 2.4.8 3 1.1z" fill="#00f076" />
        <path d="M20.4 19.8 3 28.9c-.6.3-1.3.3-1.8 0L15.6 15z" fill="#ff3a44" />
        <path d="M26 13.2c1.4.8 1.4 2.8 0 3.6l-5.6 3-4.8-4.8 4.8-4.8z" fill="#ffd400" />
      </svg>
      <span className="play-text">
        <small>Get it on</small>
        <b>Google Play</b>
      </span>
    </a>
  );
}
