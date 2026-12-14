'use client';

import React from 'react';
import { resolveMediaUrl } from '@/lib/api';

function renderInline(text) {
  const parts = [];
  let remaining = String(text || '');
  let key = 0;

  const tokenRe =
    /(\*\*[^*]+\*\*|__[^_]+__|_[^_\n]+_|`[^`]+`|\[[^\]]+\]\([^)]+\))/;

  while (remaining.length > 0) {
    const m = remaining.match(tokenRe);
    if (!m) {
      parts.push(remaining);
      break;
    }
    if (m.index > 0) {
      parts.push(remaining.slice(0, m.index));
    }
    const tok = m[0];
    if (tok.startsWith('**') || tok.startsWith('__')) {
      parts.push(
        <strong key={key++} className="font-bold text-[#384808]">
          {tok.slice(2, -2)}
        </strong>,
      );
    } else if (tok.startsWith('_')) {
      parts.push(
        <em key={key++} className="italic">
          {tok.slice(1, -1)}
        </em>,
      );
    } else if (tok.startsWith('`')) {
      parts.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 bg-[#F4F2E6] border border-[#A09048]/30 text-[#384808] font-mono text-[0.9em]"
        >
          {tok.slice(1, -1)}
        </code>,
      );
    } else if (tok.startsWith('[')) {
      const lm = tok.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (lm) {
        parts.push(
          <a
            key={key++}
            href={lm[2]}
            target={lm[2].startsWith('http') ? '_blank' : undefined}
            rel={lm[2].startsWith('http') ? 'noopener noreferrer' : undefined}
            className="text-[#384808] font-bold underline decoration-[#A09048] underline-offset-2 hover:text-[#889028]"
          >
            {lm[1]}
          </a>,
        );
      } else {
        parts.push(tok);
      }
    }
    remaining = remaining.slice(m.index + tok.length);
  }

  return parts;
}

export function MarkdownArticle({ content }) {
  const lines = String(content || '')
    .replace(/\r\n/g, '\n')
    .split('\n');

  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    if (trimmed.startsWith('#### ')) {
      elements.push(
        <h4
          key={i}
          className="font-spartan font-extrabold uppercase text-lg sm:text-xl text-[#384808] pt-2 m-0"
        >
          {renderInline(trimmed.slice(5))}
        </h4>,
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('### ')) {
      elements.push(
        <h3
          key={i}
          className="font-spartan font-extrabold uppercase text-xl sm:text-2xl text-[#384808] pt-3 m-0"
        >
          {renderInline(trimmed.slice(4))}
        </h3>,
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      elements.push(
        <h2
          key={i}
          className="font-spartan font-extrabold uppercase text-2xl sm:text-3xl text-[#384808] pt-4 pb-2 border-b border-[#A09048]/30 m-0"
        >
          {renderInline(trimmed.slice(3))}
        </h2>,
      );
      i++;
      continue;
    }

    if (trimmed.startsWith('> ')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('> ')) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      elements.push(
        <blockquote
          key={`q-${i}`}
          className="border-l-4 border-[#A09048] bg-[#F4F2E6]/70 px-5 py-4 italic text-[#384808] m-0"
        >
          {quoteLines.map((ql, qIdx) => (
            <p key={qIdx} className="m-0">
              {renderInline(ql)}
            </p>
          ))}
        </blockquote>,
      );
      continue;
    }

    if (trimmed.startsWith('![')) {
      const imgMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/);
      if (imgMatch) {
        elements.push(
          <figure key={i} className="my-5 border border-[#A09048]/35 overflow-hidden bg-[#172002]">
            <img
              src={resolveMediaUrl(imgMatch[2])}
              alt={imgMatch[1]}
              loading="lazy"
              decoding="async"
              className="w-full object-cover block"
            />
            {imgMatch[1] && (
              <figcaption className="px-4 py-2 bg-[#F4F2E6] text-xs font-body text-[#585828]">
                {imgMatch[1]}
              </figcaption>
            )}
          </figure>,
        );
        i++;
        continue;
      }
    }

    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const tableRows = [];
      while (i < lines.length && lines[i].trim().startsWith('|') && lines[i].trim().endsWith('|')) {
        const cells = lines[i]
          .trim()
          .split('|')
          .slice(1, -1)
          .map((c) => c.trim());
        const isSeparator = cells.every((c) => /^:?-+:?$/.test(c));
        if (!isSeparator) tableRows.push(cells);
        i++;
      }
      if (tableRows.length > 0) {
        const [header, ...body] = tableRows;
        elements.push(
          <div key={`tbl-${i}`} className="overflow-x-auto border border-[#A09048]/35">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-[#384808] text-white">
                  {header.map((h, hIdx) => (
                    <th key={hIdx} className="px-4 py-2.5 text-left font-spartan font-bold uppercase text-xs">
                      {renderInline(h)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#F4F2E6]/45'}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 py-2.5 border-t border-[#A09048]/20 text-[#384808]">
                        {renderInline(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
        continue;
      }
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const listItems = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i++;
      }
      elements.push(
        <ul key={`ul-${i}`} className="list-disc pl-6 space-y-1.5 m-0">
          {listItems.map((li, lIdx) => (
            <li key={lIdx}>{renderInline(li)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const listItems = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      elements.push(
        <ol key={`ol-${i}`} className="list-decimal pl-6 space-y-1.5 m-0">
          {listItems.map((li, lIdx) => (
            <li key={lIdx}>{renderInline(li)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,4}\s+|>\s+|!\[|\|.*\|$|[-*]\s+|\d+\.\s+)/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    elements.push(
      <p key={`p-${i}`} className="m-0">
        {renderInline(paraLines.join(' '))}
      </p>,
    );
  }

  return (
    <div className="space-y-5 font-body text-base sm:text-lg text-[#585828] leading-relaxed">
      {elements}
    </div>
  );
}
