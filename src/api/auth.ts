import {request} from './client';
import type {Credentials, User} from './types';

export const getCurrentUser = () => request<User>('GET', '/auth/me');
export const login = (credentials: Credentials) =>
  request<User>('POST', '/auth/login', credentials);
export const register = (credentials: Credentials) =>
  request<User>('POST', '/auth/register', credentials);
export const logout = () => request('POST', '/auth/logout');
