import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { LoginData } from '../schemas/authSchema';
import type { Tokens, User } from '../types';
import { loginRequest, profileRequest, refreshRequest } from '../services/authService';
import { clearTokens, getTokens, saveTokens } from '../services/tokenService';

type State = { user: User | null; accessToken: string | null; isAuthenticated: boolean; restoring: boolean; restoreError: string | null;
  login: (credentials: LoginData) => Promise<void>; logout: () => Promise<void>; restore: () => Promise<void>; refreshTokens: () => Promise<string> };
let generation = 0;
let refreshPromise: Promise<string> | null = null;
const secureStorage = { getItem: SecureStore.getItemAsync, setItem: SecureStore.setItemAsync, removeItem: SecureStore.deleteItemAsync };
export const useAuthStore = create<State>()(persist((set, get) => ({
  user: null, accessToken: null, isAuthenticated: false, restoring: true, restoreError: null,
  login: async credentials => {
    const current = ++generation;
    const result = await loginRequest(credentials);
    const tokens: Tokens = { accessToken: result.accessToken, refreshToken: result.refreshToken };
    await saveTokens(tokens);
    if (current !== generation) return;
    const { id, username, email, firstName, lastName } = result;
    set({ user: { id, username, email, firstName, lastName }, accessToken: tokens.accessToken, isAuthenticated: true, restoreError: null });
  },
  logout: async () => {
    ++generation;
    await clearTokens();
    set({ user: null, accessToken: null, isAuthenticated: false, restoreError: null });
  },
  restore: async () => {
    const current = ++generation;
    set({ restoring: true, restoreError: null });
    try {
      const saved = await getTokens();
      if (!saved) { if (current === generation) set({ restoring: false, user: null }); return; }
      let accessToken = saved.accessToken;
      let user: User;
      try { user = await profileRequest(accessToken); }
      catch (error) {
        if (!axios.isAxiosError(error) || error.response?.status !== 401) throw error;
        const renewed = await refreshRequest(saved.refreshToken);
        if (current !== generation) return;
        await saveTokens(renewed); accessToken = renewed.accessToken;
        user = await profileRequest(accessToken);
      }
      if (current === generation) set({ user, accessToken, isAuthenticated: true, restoring: false });
    } catch (error) {
      if (current !== generation) return;
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        await clearTokens(); set({ user: null, accessToken: null, isAuthenticated: false, restoring: false });
      } else set({ restoring: false, restoreError: 'No se pudo restaurar la sesión. Comprueba la conexión e inténtalo de nuevo.' });
    }
  },
  refreshTokens: async () => {
    if (refreshPromise) return refreshPromise;
    const current = generation;
    refreshPromise = (async () => {
      const saved = await getTokens();
      if (!saved) throw new Error('No hay sesión guardada.');
      try {
        const tokens = await refreshRequest(saved.refreshToken);
        if (current !== generation) throw new Error('La sesión cambió.');
        await saveTokens(tokens);
        if (current !== generation) throw new Error('La sesión cambió.');
        set({ accessToken: tokens.accessToken });
        return tokens.accessToken;
      } catch (error) {
        if (current === generation && axios.isAxiosError(error) && error.response?.status === 401) await get().logout();
        throw error;
      }
    })();
    try { return await refreshPromise; } finally { refreshPromise = null; }
  },
}), { name: 'auth-user-v1', storage: createJSONStorage(() => secureStorage), partialize: state => ({ user: state.user }), skipHydration: true }));
