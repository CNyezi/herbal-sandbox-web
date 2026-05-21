export interface Todo {
  id: string;
  text: string;
  createdAt: number;
  priority: number;
}

/**
 * Sort todos by priority descending. Current implementation uses
 * Array.prototype.sort with a plain comparator — not guaranteed stable
 * across engines for equal priorities. Issue 2 asks for stable sort.
 */
export function sortTodos(todos: Todo[]): Todo[] {
  return [...todos].sort((a, b) => {
    const priority = b.priority - a.priority;
    return priority === 0 ? a.createdAt - b.createdAt : priority;
  });
}
