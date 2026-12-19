import type {Todo} from '../api/types';

/** Splits todos into open and completed ones, keeping their order. */
export function splitTodos(todos: Todo[]): {open: Todo[]; completed: Todo[]} {
  return {
    open: todos.filter((todo) => !todo.completed),
    completed: todos.filter((todo) => todo.completed),
  };
}

/** Up to two uppercase initials for the avatar, e.g. "anette black" -> "AB". */
export function getInitials(name: string): string {
  const words = name
    .trim()
    .split(/[\s._-]+/)
    .filter(Boolean);
  const letters =
    words.length > 1 ? words.slice(0, 2).map((word) => word[0]) : [...(words[0] ?? '')].slice(0, 2);

  return letters.join('').toUpperCase();
}
