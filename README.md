# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Neha Padwal site: notes

- **Photos:** run `node scripts/download-images.mjs` once to copy her photos from Base44 into `public/images/`. Until then each photo falls back to the Base44 URL.
- **Home page:** `src/routes/index.tsx`. Content (services, events, quotes, FAQ, contact) lives in `src/lib/content.ts`.
- **Card options:** `/cards` shows alternative card styles from `src/components/site/cards.tsx`.
- **UI components:** `src/components/magicui/` are copied from [Magic UI](https://github.com/magicuidesign/magicui) (MIT). Animations use [Motion](https://motion.dev).
- **Fonts:** Switzer (Fontshare), Instrument Serif and Geist Mono (Google Fonts), loaded in `src/routes/__root.tsx`.
- **Sample copy to confirm with Neha:** the booking steps, FAQ answers and the Babita Choudhary quote.

## Deploy to GitHub Pages

The site has a second, fully static build made for GitHub Pages. It lives in `pages/` and builds to `dist-pages/`. On Pages, function pages use hash links (`/#event-haldi`), so every link works without a server.

1. Open this folder in VS Code and run `bun install` (or `npm install`).
2. Try it locally with `bun run build:pages`, then `bun run preview:pages`.
3. Create a GitHub repository and push this folder to its `main` branch.
4. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
5. Every push to `main` now runs `.github/workflows/deploy-pages.yml` and publishes the site to `https://<user>.github.io/<repo>/`. It also works on a custom domain, because all paths are relative.

`bun run dev` still runs the full TanStack Start app with real `/events/<name>` URLs, if you later host somewhere with a server (Vercel, Netlify, Cloudflare).

## Videos and reviews from Google Sheets (no code for Neha)

1. Make a Google Sheet with two tabs.
   - **Videos**, with headers `Event | Title | Video link | Date`. "Event" is the function (Mehendi, Haldi, Retirement, Birthday, Picnic, or any new name). "Video link" is a YouTube or Instagram link.
   - **Reviews**, with headers `Name | Event | Quote`.
2. For each tab, go to **File → Share → Publish to web**, choose the tab and **Comma-separated values (.csv)**, then press **Publish** and copy the link.
3. On GitHub, go to **Settings → Secrets and variables → Actions → Variables** and add `VITE_VIDEOS_SHEET_CSV` and `VITE_TESTIMONIALS_SHEET_CSV` with those links. Locally, put them in `.env` (see `.env.example`).
4. Run the workflow once (Actions → Deploy to GitHub Pages → Run workflow).

After that, Neha just adds rows to the sheet. The site reads the sheet in the browser, so new videos and reviews appear within a few minutes without a redeploy. A new event name gets its own page automatically. Until the links are set, the site shows sample videos that link to her channels.
