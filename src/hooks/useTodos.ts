import {useCallback} from 'react';
import {getTodo, listTodos} from '../api/todos';
import {useAsync} from './useAsync';

export const useTodos = () => useAsync(listTodos);

export function useTodo(key: string) {
  const load = useCallback(() => getTodo(key), [key]);

  return useAsync(load);
}
