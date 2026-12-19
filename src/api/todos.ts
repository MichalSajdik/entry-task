import {request} from './client';
import type {Todo, TodoInput} from './types';

const todoPath = (key: string) => `/todos/${encodeURIComponent(key)}`;

export const listTodos = () => request<Todo[]>('GET', '/todos');
export const getTodo = (key: string) => request<Todo>('GET', todoPath(key));
export const createTodo = (input: TodoInput) => request<Todo>('POST', '/todos', input);
export const updateTodo = (key: string, input: TodoInput) =>
  request<Todo>('PUT', todoPath(key), input);
export const deleteTodo = (key: string) => request('DELETE', todoPath(key));
export const setTodoCompleted = (key: string, completed: boolean) =>
  request<Todo>(completed ? 'POST' : 'DELETE', `${todoPath(key)}/complete`);
