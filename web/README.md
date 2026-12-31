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

## Deploy to Vercel
Set **Root Directory** to `web`, Framework Preset to `Vite`, Build Command `npm run build`, Output Directory `dist`.
