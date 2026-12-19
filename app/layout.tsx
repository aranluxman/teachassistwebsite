import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-serif",
  display: "swap",
});

const title = "TeachAssist Dashboard: your YRDSB marks, made clear";
const description =
  "A free app for YRDSB students. See your TeachAssist marks in a clean dashboard, get an AI study coach, a test calendar, class notes and 15 themes. Now on Google Play.";

export const metadata: Metadata = {
  metadataBase: new URL("https://ta.intelligentautomations.ca"),
  title,
  description,
  applicationName: "TeachAssist Dashboard",
  icons: {
    icon: [{ url: "/brand/icon-32.png", sizes: "32x32" }, { url: "/brand/icon-192.png", sizes: "192x192" }],
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/brand/icon-512.png", width: 512, height: 512 }],
  },
  twitter: { card: "summary", title, description },
  other: { "google-play-app": "app-id=ca.intelligentautomations.tadashboard" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef6f2" },
    { media: "(prefers-color-scheme: dark)", color: "#050d0a" },
  ],
};

// Runs before paint so the page never flashes the wrong theme.
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('site-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){d.dataset.theme='light'}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-CA"
      data-theme="light"
      className={`${inter.variable} ${interTight.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
