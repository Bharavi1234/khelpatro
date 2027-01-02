import React, { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { StreamsPage } from './pages/StreamsPage';
import { ChannelsPage } from './pages/ChannelsPage';
import { SponsorPage } from './pages/SponsorPage';
import { SupportPage } from './pages/SupportPage';

// The chat widget (FAQ KB + chat UI) is code-split so it never blocks first paint.
const ChatWidget = lazy(() => import('./components/chat/ChatWidget'));

const SCROLL_OFFSET_FALLBACK = 88;

function getHashScrollOffset(): number {
  if (typeof window === 'undefined') return SCROLL_OFFSET_FALLBACK;
  const value = Number.parseFloat(window.getComputedStyle(document.documentElement).scrollPaddingTop);
  return Number.isFinite(value) ? value : SCROLL_OFFSET_FALLBACK;
}

function desiredScrollTop(target: HTMLElement): number {
  return Math.max(0, target.getBoundingClientRect().top + window.scrollY - getHashScrollOffset());
}

/**
 * Instant scroll that also cancels any in-flight smooth scroll (native fragment
 * navigation or a previous animation). A plain `behavior: 'instant'` call alone
 * does not reliably cancel a running smooth scroll in Chromium, so the root
 * element's scroll-behavior is temporarily forced to `auto`.
 */
function jumpToScrollTop(top: number): void {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'instant' as ScrollBehavior });
  root.style.scrollBehavior = previous;
}

/**
 * Aligns the viewport to the URL hash target and keeps it aligned while async
 * content above the target (e.g. the video section loading skeleton) changes
 * height. Without re-alignment, cross-route and deep-link hash navigation can
 * stop short of the section because the target position was measured early.
 */
const ScrollManager: React.FC = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      jumpToScrollTop(0);
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    const getTarget = () => document.getElementById(id);
    const initial = getTarget();
    if (!initial) {
      jumpToScrollTop(0);
      return;
    }

    let cancelled = false;
    let userInterrupted = false;
    let resizeObserver: ResizeObserver | null = null;
    let lastDesired = desiredScrollTop(initial);
    const timers: number[] = [];

    const align = (force: boolean) => {
      if (cancelled || userInterrupted) return;
      const target = getTarget();
      if (!target) return;

      const desired = desiredScrollTop(target);
      const layoutChanged = Math.abs(desired - lastDesired) > 2;
      lastDesired = desired;

      // The initial jump is exact; only re-align when layout above the target
      // changed or a forced final check runs.
      if (!force && !layoutChanged) return;
      if (Math.abs(window.scrollY - desired) <= 2) return;
      jumpToScrollTop(desired);
    };

    const onUserIntent = () => {
      userInterrupted = true;
      resizeObserver?.disconnect();
      resizeObserver = null;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.length = 0;
    };

    const intentEvents = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    intentEvents.forEach((eventName) =>
      window.addEventListener(eventName, onUserIntent, { passive: true }),
    );

    const rafId = window.requestAnimationFrame(() => {
      if (cancelled || userInterrupted) return;
      const target = getTarget();
      if (!target) return;

      const top = desiredScrollTop(target);
      lastDesired = top;
      jumpToScrollTop(top);

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => align(false));
        if (document.body) resizeObserver.observe(document.body);
      }

      // Catch late native fragment scrolling / images / fonts settling.
      [150, 500, 1000].forEach((delay) => {
        timers.push(window.setTimeout(() => align(true), delay));
      });
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      timers.forEach((timer) => window.clearTimeout(timer));
      resizeObserver?.disconnect();
      intentEvents.forEach((eventName) =>
        window.removeEventListener(eventName, onUserIntent),
      );
    };
  }, [pathname, hash, key]);

  return null;
};

/**
 * If the lazily loaded chat chunk fails (e.g. a stale chunk after a deploy or
 * a blocked request), hide the widget instead of crashing the whole page.
 */
class ChatErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(error: unknown): void {
    console.error('[chat] widget failed to load:', error);
  }

  render(): React.ReactNode {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col bg-white text-[#141C24]">
        <Navbar />
        <main className="relative z-0 flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/streams" element={<StreamsPage />} />
            <Route path="/channels" element={<ChannelsPage />} />
            <Route path="/sponsor" element={<SponsorPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <ChatErrorBoundary>
          <Suspense fallback={null}>
            <ChatWidget />
          </Suspense>
        </ChatErrorBoundary>
      </div>
    </BrowserRouter>
  );
};

export default App;
