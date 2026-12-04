// Instancia de Axios para la API de Empresa de proyectos de software, con interceptores de autenticación.
import axios, { type InternalAxiosRequestConfig } from 'axios';
import { API_URL } from '../config';
import { useAuth } from '../stores/authStore';
import { refrescar } from './authService';
import { getAccessToken, getRefreshToken, saveTokens } from './tokenService';

export const api = axios.create({ baseURL: API_URL, timeout: 10000 });

// REQUEST: inyecta el access token
api.interceptors.request.use(async (config) => {
  const token = await getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

type ConReintento = InternalAxiosRequestConfig & { _retry?: boolean };

// RESPONSE: 401 → refresh → reintento (una sola vez)
api.interceptors.response.use(
  (respuesta) => respuesta,
  async (error) => {
    const original = error.config as ConReintento | undefined;
    if (error.response?.status === 401 && original && !original._retry) {
      original._retry = true;
      const refreshToken = await getRefreshToken();
      if (!refreshToken) {
        await useAuth.getState().salir();
        return Promise.reject(error);
      }
      try {
        const nuevos = await refrescar(refreshToken);
        await saveTokens(nuevos);
        original.headers.Authorization = `Bearer ${nuevos.accessToken}`;
        return api(original);
      } catch {
        await useAuth.getState().salir();
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  },
);
