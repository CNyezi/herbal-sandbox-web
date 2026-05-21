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

  it('orders equal priorities by createdAt ascending', () => {
    const input = [mk('later', 2), mk('middle', 2), mk('earlier', 2)];
    input[0]!.createdAt = 300; input[1]!.createdAt = 200; input[2]!.createdAt = 100;
    expect(sortTodos(input).map(t => t.id)).toEqual(['earlier', 'middle', 'later']);
  });
});
