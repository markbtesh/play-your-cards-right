import { contextualLinks } from '@/lib/connections';

const MAX_AUTO_PER_PARAGRAPH = 2;
const MAX_LINKS_PER_ARTICLE = 14;
const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const terms = contextualLinks
  .slice()
  .sort((a, b) => b.phrase.length - a.phrase.length)
  .map(link => ({ ...link, pattern: new RegExp(`\\b${escape(link.phrase)}s?\\b`, 'i') }));
const inlineLink = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const isSelf = (href: string, current: string) => href.split('#')[0].endsWith(`/${current}/`);

// Links known terms to the page that explains them, once per target per article.
function autoLink(text: string, current: string, used: Set<string>, keyPrefix: string) {
  const candidates = terms
    .filter(term => !used.has(term.href) && !isSelf(term.href, current))
    .flatMap(term => { const match = term.pattern.exec(text); return match ? [{ index: match.index, length: match[0].length, href: term.href }] : []; })
    .sort((a, b) => a.index - b.index || b.length - a.length);
  const picks: typeof candidates = [];
  for (const pick of candidates) {
    if (picks.length === MAX_AUTO_PER_PARAGRAPH || used.size + picks.length >= MAX_LINKS_PER_ARTICLE) break;
    if (picks.some(p => p.href === pick.href || (pick.index < p.index + p.length && pick.index + pick.length > p.index))) continue;
    picks.push(pick);
  }
  const parts: React.ReactNode[] = [];
  let pos = 0;
  for (const pick of picks) {
    parts.push(text.slice(pos, pick.index));
    parts.push(<a key={`${keyPrefix}-${pick.index}`} className="connected-inline" href={pick.href}>{text.slice(pick.index, pick.index + pick.length)}</a>);
    pos = pick.index + pick.length;
    used.add(pick.href);
  }
  parts.push(text.slice(pos));
  return parts;
}

// Renders a paragraph. Writers can place a link by hand with [visible text](/path/);
// the rest of the paragraph gets automatic term links. The caller owns one `used` set per article.
export function contextualText(text: string, current: string, used: Set<string>) {
  const parts: React.ReactNode[] = [];
  let pos = 0;
  for (const match of text.matchAll(inlineLink)) {
    parts.push(...autoLink(text.slice(pos, match.index), current, used, `a${pos}`));
    const [, label, href] = match;
    parts.push(isSelf(href, current) ? label : <a key={`m${match.index}`} className="connected-inline" href={href}>{label}</a>);
    used.add(href);
    pos = match.index + match[0].length;
  }
  parts.push(...autoLink(text.slice(pos), current, used, `a${pos}`));
  return parts;
}
