import axios, { type InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../stores/authStore';

type RetryConfig = InternalAxiosRequestConfig & { retried?: boolean };
export const api = axios.create({ baseURL: 'https://dummyjson.com', timeout: 15000 });
api.interceptors.request.use(config => {
  const token = useAuthStore.getState().accessToken;
  if (token) config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});
api.interceptors.response.use(response => response, async (error: unknown) => {
  if (!axios.isAxiosError(error)) throw error;
  const config = error.config as RetryConfig | undefined;
  if (error.response?.status !== 401 || !config || config.retried) throw error;
  config.retried = true;
  await useAuthStore.getState().refreshTokens();
  return api(config);
});
