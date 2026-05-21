/**
 * Parse a raw user input line into a todo payload.
 * Current behavior rejects empty strings but does NOT trim whitespace —
 * issue 3 asks for trimming.
 */
export function parseInput(raw: string): { ok: true; text: string } | { ok: false; reason: string } {
  const text = raw.trim();
  if (text === '') return { ok: false, reason: 'empty input' };
  return { ok: true, text };
}
