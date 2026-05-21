import { describe, it, expect } from 'vitest';
import { parseInput } from '../src/utils/parseInput.js';

describe('parseInput', () => {
  it('returns ok for non-empty input', () => {
    const r = parseInput('hello');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.text).toBe('hello');
  });

  it('rejects empty input', () => {
    const r = parseInput('');
    expect(r.ok).toBe(false);
  });

  it('trims surrounding whitespace', () => {
    const r = parseInput('  hello  ');
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.text).toBe('hello');
  });

  it('rejects whitespace-only input', () => {
    const r = parseInput('   ');
    expect(r.ok).toBe(false);
  });
});
