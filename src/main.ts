import { parseInput } from './utils/parseInput.js';
import { sortTodos, type Todo } from './utils/sortTodos.js';

const form = document.getElementById('todo-form') as HTMLFormElement | null;
const input = document.getElementById('todo-input') as HTMLInputElement | null;
const list = document.getElementById('todo-list') as HTMLUListElement | null;

const todos: Todo[] = [];

function render(): void {
  if (!list) return;
  list.innerHTML = '';
  for (const t of sortTodos(todos)) {
    const li = document.createElement('li');
    li.textContent = `${t.priority}: ${t.text}`;
    list.appendChild(li);
  }
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!input) return;
  const result = parseInput(input.value);
  if (!result.ok) return;
  todos.push({
    id: crypto.randomUUID(),
    text: result.text,
    createdAt: Date.now(),
    priority: 1
  });
  input.value = '';
  render();
});

render();
