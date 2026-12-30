import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, Newspaper, Radio, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatRelativeTime } from '../utils/bsCalendar';
import { UI_TEXT } from '../utils/i18n';

export const NotificationDrawer: React.FC = () => {
  const {
    isNotificationsOpen,
    setIsNotificationsOpen,
    notifications,
    lang,
    markAllNotificationsRead,
    markNotificationRead,
  } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsNotificationsOpen(false);
    };
    if (isNotificationsOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isNotificationsOpen, setIsNotificationsOpen]);

  if (!isNotificationsOpen) return null;

  const activeNotifs = notifications.filter((n) => n.active);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#101D3B]/40 backdrop-blur-[2px]"
      onClick={() => setIsNotificationsOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E2E7F0] px-5 py-4">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#0752C7]" />
            <h2 className="text-base font-extrabold text-[#101D3B]">
              {UI_TEXT.notifications[lang]}
            </h2>
          </div>
          <div className="flex items-center gap-1">
            {activeNotifs.length > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold text-[#0752C7] hover:bg-[#EBF2FD]"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                {UI_TEXT.markAllRead[lang]}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsNotificationsOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full text-[#788398] hover:bg-[#F5F7FC] hover:text-[#101D3B]"
              aria-label="Close notifications"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {activeNotifs.length === 0 ? (
            <div className="py-14 text-center text-sm text-[#788398]">
              {UI_TEXT.noNotifications[lang]}
            </div>
          ) : (
            activeNotifs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  markNotificationRead(item.id);
                  if (item.link) {
                    setIsNotificationsOpen(false);
                    navigate(item.link);
                  }
                }}
                className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                  item.read
                    ? 'border-[#E2E7F0] bg-white hover:bg-[#F8FAFE]'
                    : 'border-[#0752C7]/25 bg-[#EBF2FD]/65 hover:bg-[#EBF2FD]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    item.type === 'match'
                      ? 'bg-[#FDECEC] text-[#E33437]'
                      : item.type === 'news'
                        ? 'bg-[#EBF2FD] text-[#0752C7]'
                        : 'bg-[#EEF2FF] text-[#3730A3]'
                  }`}
                >
                  {item.type === 'match' ? (
                    <Radio className="h-4 w-4" />
                  ) : item.type === 'news' ? (
                    <Newspaper className="h-4 w-4" />
                  ) : (
                    <Bell className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-bold text-[#101D3B]">
                      {item.title[lang]}
                    </span>
                    {!item.read && (
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E33437]" />
                    )}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#4B566C]">
                    {item.message[lang]}
                  </p>
                  <span className="mt-1.5 block text-[11px] font-medium text-[#788398]">
                    {formatRelativeTime(item.createdAtIso, lang)}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
