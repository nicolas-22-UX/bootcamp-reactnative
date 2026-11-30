import * as SecureStore from 'expo-secure-store';
import { z } from 'zod';
import type { Tokens } from '../types';
const key = 'auth-tokens-v1';
const schema = z.object({ accessToken: z.string().min(1), refreshToken: z.string().min(1) });
let operations: Promise<void> = Promise.resolve();
function enqueue(task: () => Promise<void>): Promise<void> {
  const next = operations.then(task);
  operations = next.catch(() => {});
  return next;
}
export async function saveTokens(tokens: Tokens): Promise<void> { await enqueue(() => SecureStore.setItemAsync(key, JSON.stringify(tokens))); }
export async function getTokens(): Promise<Tokens | null> {
  await operations;
  const value = await SecureStore.getItemAsync(key);
  if (!value) return null;
  const parsed = schema.safeParse(JSON.parse(value));
  if (!parsed.success) throw new Error('La sesión guardada no es válida.');
  return parsed.data;
}
export async function clearTokens(): Promise<void> { await enqueue(() => SecureStore.deleteItemAsync(key)); }
