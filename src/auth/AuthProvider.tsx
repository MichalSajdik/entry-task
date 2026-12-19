import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import * as authApi from '../api/auth';
import {ApiError} from '../api/client';
import type {Credentials, User} from '../api/types';

type AuthState =
  | {status: 'loading'}
  | {status: 'error'; error: Error}
  | {status: 'anonymous'}
  | {status: 'authenticated'; user: User};

type AuthContextValue = {
  state: AuthState;
  signIn: (credentials: Credentials) => Promise<void>;
  signUp: (credentials: Credentials) => Promise<void>;
  signOut: () => Promise<void>;
  retry: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

/** Knows who is signed in. The session itself lives in an HttpOnly cookie set by the API. */
export function AuthProvider({children}: {children: ReactNode}) {
  const [state, setState] = useState<AuthState>({status: 'loading'});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    authApi.getCurrentUser().then(
      (user) => !ignore && setState({status: 'authenticated', user}),
      (error: Error) => {
        if (ignore) return;
        const notSignedIn = error instanceof ApiError && error.status === 401;
        setState(notSignedIn ? {status: 'anonymous'} : {status: 'error', error});
      }
    );

    return () => {
      ignore = true;
    };
  }, [attempt]);

  const value: AuthContextValue = {
    state,
    signIn: async (credentials) => {
      setState({status: 'authenticated', user: await authApi.login(credentials)});
    },
    signUp: async (credentials) => {
      setState({status: 'authenticated', user: await authApi.register(credentials)});
    },
    signOut: async () => {
      await authApi.logout();
      setState({status: 'anonymous'});
    },
    retry: () => {
      setState({status: 'loading'});
      setAttempt((current) => current + 1);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');

  return context;
}

/** The signed-in user; only usable below the route guard for authenticated pages. */
export function useUser(): User {
  const {state} = useAuth();
  if (state.status !== 'authenticated') throw new Error('No signed-in user');

  return state.user;
}
