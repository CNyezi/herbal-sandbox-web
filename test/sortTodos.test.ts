import { describe, it, expect } from 'vitest';
import { sortTodos, type Todo } from '../src/utils/sortTodos.js';

const mk = (id: string, priority: number): Todo => ({
  id, text: id, createdAt: 0, priority
});

describe('sortTodos', () => {
  it('sorts by priority descending', () => {
    const result = sortTodos([mk('a', 1), mk('b', 3), mk('c', 2)]);
    expect(result.map(t => t.id)).toEqual(['b', 'c', 'a']);
  });

  it('does not mutate the input array', () => {
    const input = [mk('a', 1), mk('b', 2)];
    const snapshot = [...input];
    sortTodos(input);
    expect(input).toEqual(snapshot);
  });
});
