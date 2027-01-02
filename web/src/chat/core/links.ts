/**
 * Central URL safety check for links rendered inside chat messages/actions.
 * Only https/http, validated mailto: and known in-site routes are allowed.
 */

const INTERNAL_PATHS = new Set(['/', '/streams', '/channels', '/sponsor', '/support']);
const INTERNAL_HASHES = new Set([
  '#home',
  '#popular-streams',
  '#channels',
  '#journey',
  '#sponsor',
  '#support',
]);

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export function safeHref(rawHref: string): string | null {
  const href = (rawHref || '').trim();
  if (!href) return null;

  if (/^https?:\/\//i.test(href)) {
    try {
      const url = new URL(href);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
      return url.toString();
    } catch {
      return null;
    }
  }

  if (/^mailto:/i.test(href)) {
    const address = href.slice('mailto:'.length).trim();
    return EMAIL_RE.test(address) ? `mailto:${address}` : null;
  }

  if (href.startsWith('#')) {
    return INTERNAL_HASHES.has(href) ? href : null;
  }

  if (href.startsWith('/') && !href.startsWith('//')) {
    const [pathAndQuery, hashPart] = href.split('#');
    const pathname = pathAndQuery.split('?')[0] || '/';
    if (pathname === '/') {
      return hashPart ? (INTERNAL_HASHES.has(`#${hashPart}`) ? href : null) : '/';
    }
    if (!INTERNAL_PATHS.has(pathname)) return null;
    if (hashPart && !INTERNAL_HASHES.has(`#${hashPart}`)) return null;
    return href;
  }

  return null;
}

export function isInternalHref(href: string): boolean {
  return href.startsWith('/') && !href.startsWith('//');
}
