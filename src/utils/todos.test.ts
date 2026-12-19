import type {Todo} from '../api/types';
import {getInitials, splitTodos} from './todos';

const todo = (key: string, completed: boolean): Todo => ({
  key,
  title: key,
  description: null,
  completed,
  createdAt: '2026-01-01T00:00:00+00:00',
});

describe('splitTodos', () => {
  it('separates open from completed todos and keeps their order', () => {
    const {open, completed} = splitTodos([
      todo('ZEN00001', false),
      todo('ZEN00002', true),
      todo('ZEN00003', false),
      todo('ZEN00004', true),
    ]);

    expect(open.map((item) => item.key)).toEqual(['ZEN00001', 'ZEN00003']);
    expect(completed.map((item) => item.key)).toEqual(['ZEN00002', 'ZEN00004']);
  });

  it('handles an empty list', () => {
    expect(splitTodos([])).toEqual({open: [], completed: []});
  });
});

describe('getInitials', () => {
  it('uses the first letters of two words', () => {
    expect(getInitials('anette black')).toBe('AB');
    expect(getInitials('anette.black')).toBe('AB');
  });

  it('uses the first two letters of a single word', () => {
    expect(getInitials('zed')).toBe('ZE');
    expect(getInitials('x')).toBe('X');
  });

  it('copes with blank names', () => {
    expect(getInitials('  ')).toBe('');
  });
});
