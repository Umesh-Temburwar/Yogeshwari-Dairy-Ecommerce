import React from 'react';

/**
 * Wraps matched query portions in a subtle highlight mark.
 */
export function highlightMatchingText(text: string, query: string): React.ReactNode {
  if (!query || !query.trim() || !text) return text;

  const escapedQuery = query.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  const parts = text.split(regex);

  if (parts.length === 1) return text;

  return parts.map((part, index) =>
    regex.test(part) ? (
      <mark
        key={index}
        className="bg-emerald-100 text-emerald-900 font-extrabold px-0.5 rounded-xs"
      >
        {part}
      </mark>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}
