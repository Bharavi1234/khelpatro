import React, { Fragment } from 'react';
import { useNavigate } from 'react-router-dom';
import { isInternalHref, safeHref } from '../../chat/core/links';

/**
 * Rich, safe chat renderer for assistant messages.
 *
 * Supported lightweight formatting:
 *  - paragraphs and line breaks
 *  - headings ("### Heading")
 *  - bullet lists ("-", "*", "•") and numbered lists ("1. ...")
 *  - simple markdown tables (| a | b | with a | --- | --- | separator)
 *  - **bold**, `inline code`
 *  - URLs, www. links, email addresses, and [label](url) markdown links
 *
 * Everything becomes React nodes — never dangerouslySetInnerHTML. Raw HTML in
 * model output is displayed as harmless text, and every link passes through
 * `safeHref` before it becomes an anchor.
 */

const INLINE_RE =
  /(\[[^\]\n]+\]\([^)\s]+\)|\*\*[^*\n]+\*\*|`[^`\n]+`|https?:\/\/[^\s<>"]+|www\.[^\s<>"]+|[\w.+-]+@[\w-]+\.[\w.-]+)/gi;

const TRAILING_PUNCTUATION = /[.,!?;:'")\]]+$/;
const HEADING_RE = /^\s{0,3}(#{1,4})\s+(.+?)\s*#*\s*$/;
const BULLET_RE = /^\s*[-*•]\s+(.+)$/;
const NUMBERED_RE = /^\s*(\d+)[.)]\s+(.+)$/;
const TABLE_SEPARATOR_RE = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/;

const LINK_CLASS =
  'font-medium text-[#00646F] underline decoration-[#087F8C]/40 underline-offset-2 transition-colors hover:text-[#087F8C] hover:decoration-[#087F8C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]/40 rounded-sm';

function splitTrailing(token: string): { core: string; trailing: string } {
  const match = token.match(TRAILING_PUNCTUATION);
  if (!match) return { core: token, trailing: '' };
  const trailing = match[0];
  return { core: token.slice(0, token.length - trailing.length), trailing };
}

function safeAnchor(
  href: string,
  label: React.ReactNode,
  key: string,
  onInternalNavigate?: (href: string) => void,
): React.ReactNode {
  const isInternal = isInternalHref(href) || href.startsWith('#');
  const isMail = href.startsWith('mailto:');
  if (isInternal && onInternalNavigate) {
    return (
      <button
        key={key}
        type="button"
        onClick={() => onInternalNavigate(href)}
        className={`${LINK_CLASS} inline cursor-pointer bg-transparent p-0 text-left`}
      >
        {label}
      </button>
    );
  }
  return (
    <a
      key={key}
      href={href}
      target={isInternal || isMail ? undefined : '_blank'}
      rel={isInternal || isMail ? undefined : 'noopener noreferrer'}
      className={LINK_CLASS}
    >
      {label}
    </a>
  );
}

function renderInline(
  text: string,
  keyPrefix: string,
  onInternalNavigate?: (href: string) => void,
): React.ReactNode[] {
  const parts = text.split(INLINE_RE);
  const nodes: React.ReactNode[] = [];

  parts.forEach((part, index) => {
    if (!part) return;
    const key = `${keyPrefix}-${index}`;

    // [label](href)
    if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const match = part.match(/^\[([^\]\n]+)\]\(([^)\s]+)\)$/);
      if (match) {
        const href = safeHref(match[2]);
        if (href) {
          nodes.push(safeAnchor(href, match[1], key, onInternalNavigate));
          return;
        }
      }
      nodes.push(<Fragment key={key}>{part}</Fragment>);
      return;
    }

    // **bold**
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      nodes.push(
        <strong key={key} className="font-semibold text-[#0B1528]">
          {part.slice(2, -2)}
        </strong>,
      );
      return;
    }

    // `code`
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      nodes.push(
        <code
          key={key}
          className="rounded bg-[#0B1528]/5 px-1 py-0.5 font-mono text-[12px] text-[#0B1528]"
        >
          {part.slice(1, -1)}
        </code>,
      );
      return;
    }

    // Bare URL (http/https or www.)
    if (/^https?:\/\//i.test(part) || /^www\./i.test(part)) {
      const { core, trailing } = splitTrailing(part);
      const rawHref = /^www\./i.test(core) ? `https://${core}` : core;
      const href = safeHref(rawHref);
      if (href) {
        nodes.push(
          <Fragment key={key}>
            {safeAnchor(href, core, `${key}-a`, onInternalNavigate)}
            {trailing}
          </Fragment>,
        );
      } else {
        nodes.push(<Fragment key={key}>{part}</Fragment>);
      }
      return;
    }

    // Email address
    if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(part)) {
      const { core, trailing } = splitTrailing(part);
      const href = safeHref(`mailto:${core}`);
      if (href) {
        nodes.push(
          <Fragment key={key}>
            {safeAnchor(href, core, `${key}-a`, onInternalNavigate)}
            {trailing}
          </Fragment>,
        );
      } else {
        nodes.push(<Fragment key={key}>{part}</Fragment>);
      }
      return;
    }

    nodes.push(<Fragment key={key}>{part}</Fragment>);
  });

  return nodes;
}

function splitTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
  return trimmed.split('|').map((cell) => cell.trim());
}

function isTableStart(lines: string[], index: number): boolean {
  const header = lines[index];
  const separator = lines[index + 1];
  if (!header || !separator) return false;
  if (!header.includes('|')) return false;
  const headerCells = splitTableRow(header);
  if (headerCells.length < 2) return false;
  if (!TABLE_SEPARATOR_RE.test(separator)) return false;
  return splitTableRow(separator).length === headerCells.length;
}

function isBlockStart(lines: string[], index: number): boolean {
  const line = lines[index];
  if (!line || !line.trim()) return true;
  if (HEADING_RE.test(line)) return true;
  if (BULLET_RE.test(line) || NUMBERED_RE.test(line)) return true;
  if (isTableStart(lines, index)) return true;
  return false;
}

export const ChatRichText: React.FC<{ text: string; onNavigate?: () => void }> = ({
  text,
  onNavigate,
}) => {
  const navigate = useNavigate();
  if (!text) return null;

  const handleInternalNavigate = (href: string) => {
    navigate(href.startsWith('#') ? `/${href}` : href);
    onNavigate?.();
  };

  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Heading
    const heading = line.match(HEADING_RE);
    if (heading) {
      const level = heading[1].length;
      const content = renderInline(heading[2], `h-${i}`, handleInternalNavigate);
      if (level <= 2) {
        blocks.push(
          <h3
            key={`h-${i}`}
            className="mb-1 mt-2.5 font-display text-[15px] leading-snug tracking-wide text-[#0B1528] first:mt-0"
          >
            {content}
          </h3>,
        );
      } else {
        blocks.push(
          <h4
            key={`h-${i}`}
            className="mb-1 mt-2 font-display text-[13.5px] leading-snug text-[#0B1528] first:mt-0"
          >
            {content}
          </h4>,
        );
      }
      i += 1;
      continue;
    }

    // Bullet list
    if (BULLET_RE.test(line)) {
      const items: React.ReactNode[] = [];
      let j = i;
      while (j < lines.length) {
        const bullet = lines[j].match(BULLET_RE);
        if (!bullet) break;
        items.push(
          <li key={`li-${j}`} className="pl-0.5">
            {renderInline(bullet[1], `li-${j}`, handleInternalNavigate)}
          </li>,
        );
        j += 1;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-1.5 list-disc space-y-1 pl-5 marker:text-[#087F8C] first:mt-0 last:mb-0"
        >
          {items}
        </ul>,
      );
      i = j;
      continue;
    }

    // Numbered list
    if (NUMBERED_RE.test(line)) {
      const items: React.ReactNode[] = [];
      let j = i;
      while (j < lines.length) {
        const numbered = lines[j].match(NUMBERED_RE);
        if (!numbered) break;
        items.push(
          <li key={`oli-${j}`} className="pl-0.5">
            {renderInline(numbered[2], `oli-${j}`, handleInternalNavigate)}
          </li>,
        );
        j += 1;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="my-1.5 list-decimal space-y-1 pl-5 marker:font-semibold marker:text-[#087F8C] first:mt-0 last:mb-0"
        >
          {items}
        </ol>,
      );
      i = j;
      continue;
    }

    // Table
    if (isTableStart(lines, i)) {
      const headerCells = splitTableRow(line);
      const columns = Math.min(headerCells.length, 8);
      const rows: string[][] = [];
      let j = i + 2;
      while (j < lines.length && rows.length < 20) {
        const rowLine = lines[j];
        if (!rowLine.trim() || !rowLine.includes('|')) break;
        if (HEADING_RE.test(rowLine) || BULLET_RE.test(rowLine)) break;
        const cells = splitTableRow(rowLine).slice(0, columns);
        while (cells.length < columns) cells.push('');
        rows.push(cells);
        j += 1;
      }

      blocks.push(
        <div
          key={`table-${i}`}
          className="my-2 max-w-full overflow-x-auto rounded-xl border border-[#DCE7EA]"
        >
          <table className="w-full min-w-[280px] border-collapse text-left text-[12px] leading-snug">
            <thead className="bg-[#F0F7F8]">
              <tr>
                {headerCells.slice(0, columns).map((cell, cellIndex) => (
                  <th
                    key={`th-${i}-${cellIndex}`}
                    scope="col"
                    className="whitespace-nowrap px-2.5 py-1.5 font-bold text-[#0B1528]"
                  >
                    {renderInline(cell, `th-${i}-${cellIndex}`, handleInternalNavigate)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={`tr-${i}-${rowIndex}`} className="border-t border-[#E5EEF0]">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`td-${i}-${rowIndex}-${cellIndex}`}
                      className="px-2.5 py-1.5 align-top text-[#26384A]"
                    >
                      {renderInline(cell, `td-${i}-${rowIndex}-${cellIndex}`, handleInternalNavigate)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      i = j;
      continue;
    }

    // Paragraph (preserve single line breaks inside a paragraph)
    const paragraphLines: string[] = [];
    let j = i;
    while (j < lines.length && !isBlockStart(lines, j)) {
      paragraphLines.push(lines[j]);
      j += 1;
    }
    // Defensive progress guard in case a block matcher ever fails to consume.
    if (j === i) {
      paragraphLines.push(line);
      j = i + 1;
    }

    blocks.push(
      <p key={`p-${i}`} className="my-1.5 break-words first:mt-0 last:mb-0">
        {paragraphLines.map((paragraphLine, lineIndex) => (
          <Fragment key={`pl-${i}-${lineIndex}`}>
            {lineIndex > 0 && <br />}
            {renderInline(paragraphLine, `pl-${i}-${lineIndex}`, handleInternalNavigate)}
          </Fragment>
        ))}
      </p>,
    );
    i = j;
  }

  return <div className="kkk-chat-richtext text-[13.5px] leading-relaxed text-[#1B2A3A]">{blocks}</div>;
};
