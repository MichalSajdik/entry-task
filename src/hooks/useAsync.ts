import {useEffect, useState} from 'react';

export type AsyncState<T> =
  | {status: 'loading'}
  | {status: 'error'; error: Error}
  | {status: 'success'; data: T};

/**
 * Runs `load` on mount and whenever it changes (pass a stable function, e.g. via useCallback).
 * `reload` fetches again while keeping the current data on screen until the result arrives.
 */
export function useAsync<T>(load: () => Promise<T>) {
  const [state, setState] = useState<AsyncState<T>>({status: 'loading'});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    load().then(
      (data) => !ignore && setState({status: 'success', data}),
      (error: Error) => !ignore && setState({status: 'error', error})
    );

    return () => {
      ignore = true;
    };
  }, [load, attempt]);

  const reload = () => setAttempt((current) => current + 1);
  const retry = () => {
    setState({status: 'loading'});
    reload();
  };

  return {state, reload, retry};
}
