import React, { useEffect, useRef } from 'react';
import { useChatbot } from '../../chat/useChatbot';
import { ChatLauncher } from './ChatLauncher';
import { ChatPanel } from './ChatPanel';

/**
 * Keeps the floating button from covering the bottom control bar of an
 * embedded YouTube player. Geometry-only (cross-origin iframes are fine).
 * The offset is written to the launcher's `--kkk-dodge` CSS variable.
 */
function useLauncherDodge(): void {
  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      const launcher = document.getElementById('kkk-chat-launcher');
      if (!launcher) return;

      // Hidden while the panel is open — nothing to dodge.
      if (launcher.getAttribute('data-open') === 'true') {
        launcher.style.setProperty('--kkk-dodge', '0px');
        return;
      }

      // Measure the base position (without a previous dodge) to avoid feedback.
      launcher.style.setProperty('--kkk-dodge', '0px');
      const base = launcher.getBoundingClientRect();

      let lift = 0;
      const players = document.querySelectorAll('iframe');
      for (const player of players) {
        const rect = player.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        // YouTube's control bar occupies roughly the bottom 56px of the player.
        const controlTop = rect.bottom - 56;
        const horizontalOverlap = base.right > rect.left && base.left < rect.right;
        const verticalOverlap = base.bottom > controlTop && base.top < rect.bottom;
        if (!horizontalOverlap || !verticalOverlap) continue;

        const required = base.bottom - (controlTop - 10);
        if (required > lift) lift = required;
      }

      lift = Math.max(0, Math.min(260, Math.round(lift)));
      launcher.style.setProperty('--kkk-dodge', `${lift}px`);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(compute);
    };

    window.addEventListener('scroll', schedule, true);
    window.addEventListener('resize', schedule);
    const t1 = window.setTimeout(schedule, 900);
    const t2 = window.setTimeout(schedule, 2800);
    const interval = window.setInterval(schedule, 1800);
    schedule();

    return () => {
      window.removeEventListener('scroll', schedule, true);
      window.removeEventListener('resize', schedule);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearInterval(interval);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}

/**
 * Khel Ko Kura Assistant — root chat widget.
 * Mounted once in App.tsx and lazy-loaded so the FAQ/chat bundle never blocks
 * the initial website render.
 */
const ChatWidget: React.FC = () => {
  const chat = useChatbot();
  const hasBeenOpen = useRef(false);

  useLauncherDodge();

  // Return keyboard focus to the launcher after the panel closes.
  useEffect(() => {
    if (chat.isOpen) {
      hasBeenOpen.current = true;
      return;
    }
    if (!hasBeenOpen.current) return;
    hasBeenOpen.current = false;
    const focusLauncher = () => {
      document
        .getElementById('kkk-chat-launcher')
        ?.focus({ preventScroll: true });
    };
    // The launcher fades/visibility-swaps in over ~0.22s; focusing while it is
    // still `visibility: hidden` is silently ignored by browsers. Wait for the
    // transition, then re-check once in case the browser dropped focus late.
    const timers = [
      window.setTimeout(focusLauncher, 280),
      window.setTimeout(() => {
        const panel = document.getElementById('kkk-chat-panel');
        const active = document.activeElement;
        if (!active || active === document.body || (panel && panel.contains(active))) {
          focusLauncher();
        }
      }, 620),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [chat.isOpen]);

  return (
    <>
      <ChatLauncher isOpen={chat.isOpen} unread={chat.unread} onToggle={chat.toggle} />
      <ChatPanel chat={chat} />
    </>
  );
};

export default ChatWidget;
