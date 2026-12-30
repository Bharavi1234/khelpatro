# KhelPatro Web Platform (खेलपात्रो)

Responsive web version of the KhelPatro Nepali sports platform, built with **React**, **TypeScript**, **Tailwind CSS**, **Bikram Sambat (`nepali-date-converter`)**, and **Firebase**.

## Project Structure
```
web/
├── public/images/          # Generated editorial Nepali sports photography
├── src/
│   ├── components/         # Navbar, Footer, MatchCard, NewsCard, SearchModal, NotificationDrawer, Badges, KhelPatroLogo
│   ├── context/            # AppContext (NE/EN language, auth session, reactive CRUD store)
│   ├── data/               # types.ts & clearly labeled demoData.ts
│   ├── pages/              # HomePage, PatroPage, NewsPage, ArticleDetailPage, MatchCentrePage, AdminLoginPage, AdminDashboardPage
│   ├── services/           # firebase.ts, authService.ts, dataService.ts, liveScoreAdapter.ts
│   └── utils/              # bsCalendar.ts (Bikram Sambat ↔ AD conversion, Nepali numerals, NPT time), i18n.ts
├── firestore.rules         # Production-grade RBAC security rules
├── firestore.indexes.json  # Composite indexes for matches & news
├── storage.rules           # Image upload security rules (<= 5MB, editors/admins only)
├── firebase.json           # Hosting SPA rewrites & rules pointers
└── .env.example            # Firebase & future live-score API environment variables
```

## Quick Start
```bash
npm install
npm run dev
```
Runs out-of-the-box with clearly identified **Demonstration Data** (including a Demo Preview RBAC session inside `/admin`).

## Connecting Firebase
1. Copy `.env.example` to `.env.local` and fill in your Firebase project keys (`VITE_FIREBASE_*`).
2. Create an initial `super_admin` document in Firestore at `users/{your_uid}` with `{ role: "super_admin", email: "...", displayName: "...", createdAt: <timestamp>, updatedAt: <timestamp> }`.
3. Deploy rules and hosting:
```bash
npm run build
npx firebase-tools deploy
```

## External Live-Score Integration
All external score feeds are strictly isolated behind `src/services/liveScoreAdapter.ts`. Implement `LiveScoreProvider` or set `VITE_LIVE_SCORE_API_URL` and `VITE_LIVE_SCORE_API_KEY` to stream live Cricket, Football, and Volleyball updates without touching UI components.
