/**
 * Reading time for blog cards, using the same formula as the "N min read" in the
 * @nebari/starlight page header (src/utils/reading-time.ts in that package), so a card
 * and its post always agree. The theme doesn't export this helper, so it's copied here.
 * If the theme's formula changes, update this file to match.
 */
const WORDS_PER_MINUTE = 200;

function prose(source: string): string {
  return source
    .replace(/^[ \t]*(```|~~~)[\s\S]*?^[ \t]*\1[ \t]*$/gm, ' ')
    .replace(/^[ \t]*(?:import|export)\s[^\n]*$/gm, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*\[[^\]]+\]:\s*\S+$/gm, ' ')
    .replace(/[#>*_~`|]/g, ' ');
}

function countWords(source: string): number {
  const text = prose(source).trim();
  if (!text) return 0;
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

export function readingTimeMinutes(source: string): number {
  return Math.max(1, Math.round(countWords(source) / WORDS_PER_MINUTE));
}
