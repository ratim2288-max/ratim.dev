import { INITIAL_COMMENTS } from '../data/portfolioData';

const STORAGE_KEY = 'ratim_portfolio_guestbook_v1';

// Ready for Supabase later: set VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY in .env
export const IS_SUPABASE_CONFIGURED = Boolean(
  import.meta.env?.VITE_SUPABASE_URL && import.meta.env?.VITE_SUPABASE_ANON_KEY
);

export function loadComments() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_COMMENTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_COMMENTS;
    return parsed;
  } catch {
    return INITIAL_COMMENTS;
  }
}

export function saveComments(comments) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
  } catch {
    // Ignore storage quota errors (e.g. very large base64 avatar)
  }
}

export function formatRelativeTime(timestamp, timeCopy) {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return timeCopy.justNow;
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}${timeCopy.minuteAgo}`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}${timeCopy.hourAgo}`;
  const days = Math.floor(hrs / 24);
  return `${days}${timeCopy.dayAgo}`;
}
