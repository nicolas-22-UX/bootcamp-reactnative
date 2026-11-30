import axios from 'axios';
import { z } from 'zod';
import type { LoginData } from '../schemas/authSchema';
const user = z.object({ id: z.number(), username: z.string(), email: z.string(), firstName: z.string(), lastName: z.string() });
const tokens = z.object({ accessToken: z.string().min(1), refreshToken: z.string().min(1) });
const client = axios.create({ baseURL: 'https://dummyjson.com', timeout: 15000 });
export async function loginRequest(credentials: LoginData) {
  const { data } = await client.post<unknown>('/auth/login', { ...credentials, expiresInMins: 30 });
  return user.extend(tokens.shape).parse(data);
}
export async function refreshRequest(refreshToken: string) {
  const { data } = await client.post<unknown>('/auth/refresh', { refreshToken, expiresInMins: 30 });
  return tokens.parse(data);
}
export async function profileRequest(accessToken: string) {
  const { data } = await client.get<unknown>('/auth/me', { headers: { Authorization: `Bearer ${accessToken}` } });
  return user.parse(data);
}
