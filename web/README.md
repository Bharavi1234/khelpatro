# KHEL KO KURA — Official Brand Website

Minimalist, editorial official website for **KHEL KO KURA** (`@Khelkokura`), a Nepali sports YouTube channel founded by **Sagar Basnet**.

## Verified YouTube Channel Connection
All YouTube links, subscribe buttons, playlists, and API queries read strictly from [`src/config/youtube.ts`](./src/config/youtube.ts):

- **Channel:** `KHEL KO KURA` (`@Khelkokura`)
- **Channel URL:** https://www.youtube.com/@Khelkokura
- **Subscribe URL:** https://www.youtube.com/@Khelkokura?sub_confirmation=1
- **Channel ID:** `UC14k2fWeVSd9xSspjJyTuNA`
- **Uploads Playlist ID:** `UU14k2fWeVSd9xSspjJyTuNA`

## Updating Content Easily
- **Brand info, Sagar Basnet portrait, social URLs, milestones, email:** edit [`src/config/brand.ts`](./src/config/brand.ts)
- **Creator portrait:** drop the official photo at `public/brand/sagar-basnet.jpg` and set `creatorPortraitUrl: '/brand/sagar-basnet.jpg'`
- **Pinned featured video IDs:** add real `@Khelkokura` video IDs to `FEATURED_VIDEO_IDS` in [`src/config/youtube.ts`](./src/config/youtube.ts)
- **Automatic latest videos + live stream detection:** add a domain-restricted public `VITE_YOUTUBE_API_KEY` in `.env.local` (or Vercel Environment Variables). When omitted, the site uses the official `@Khelkokura` uploads playlist embed (`UU14k2fWeVSd9xSspjJyTuNA`).

## Local Development & Build
```bash
npm install
npm run dev
npm run build
```

## Deploy to Cloudflare (Workers + Static Assets)
The site and API are served by the `khelpatro` Worker (`wrangler.jsonc`).

```bash
npm run build
npx wrangler deploy
```

- **Static assets:** `dist/` is bound as `ASSETS`; `/api/*` runs the Worker first.
- **YouTube API key (optional):** `npx wrangler secret put YOUTUBE_API_KEY` (never put it in frontend code).
- **Chatbot AI:** uses the Workers AI binding `AI` declared in `wrangler.jsonc` (no API key/secret needed). Optional Worker variables: `CHAT_MODEL`, `CHAT_DAILY_AI_LIMIT`; optional KV binding `CHAT_KV` for durable daily counters. `POST /api/chat` stays fully server-side.
- **Routing:** `/api/chat` and `/api/popular-streams` are handled by the Worker; SPA fallback is enabled for `/streams`, `/channels`, `/sponsor`, `/support`.
