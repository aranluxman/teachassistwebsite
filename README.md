# TeachAssist Dashboard: landing page

The marketing site for the TeachAssist Dashboard Android app. It's built with Next.js and exports to plain static files.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to /out
```

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `out`

It works the same on Netlify, Vercel or any static host.

## Where things live

| What | File |
|---|---|
| Links (Play Store, web app, privacy, email) | `lib/site.ts` |
| All page text, features, comparison table, FAQ | `app/page.tsx` |
| Colours, spacing, light/dark tokens | `app/globals.css` (top of file) |
| Phone frame | `components/Phone.tsx` |
| Interactive theme picker | `components/ThemeStudio.tsx` |
| App screenshots | `public/shots/` (`name-light.webp` + `name-dark.webp`) |

## Swapping a screenshot

1. Save the new image as `public/shots/<name>-light.webp` and `<name>-dark.webp`, at 720 px wide and the same phone shape.
2. Update `lib/shot-tops.json` with the image's top-edge colour. That colour fills the fake status bar above the screenshot.

The current screenshots come from the app's Demo mode, so they contain sample data only.
